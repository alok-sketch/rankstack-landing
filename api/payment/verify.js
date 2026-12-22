import {
  AUDIT_PRICE_INR,
  unsealReport,
  verifyRazorpaySignature,
} from '../../engine/paymentSeal.js';

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed. Use POST /api/payment/verify.' });
  }

  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keySecret) {
    return res.status(503).json({
      error: 'Razorpay secret key is not configured on the server.',
    });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const {
      razorpay_order_id: orderId,
      razorpay_payment_id: paymentId,
      razorpay_signature: signature,
      sealedAudit,
    } = body;

    const validSig = verifyRazorpaySignature({
      orderId,
      paymentId,
      signature,
      secret: keySecret,
    });

    if (!validSig) {
      return res.status(400).json({
        error: 'Payment signature verification failed. Report remains locked.',
      });
    }

    const fullAudit = unsealReport(sealedAudit);

    return res.status(200).json({
      unlocked: true,
      audit: {
        ...fullAudit,
        locked: false,
        payment: {
          paid: true,
          amountInr: AUDIT_PRICE_INR,
          orderId,
          paymentId,
          verifiedAt: new Date().toISOString(),
        },
      },
    });
  } catch (err) {
    return res.status(400).json({
      error: err.message || 'Could not verify payment or unlock report',
    });
  }
}

