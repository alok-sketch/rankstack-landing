import { AUDIT_PRICE_INR, unsealReport } from '../../engine/paymentSeal.js';
import { getTempAudit, getTempOrder } from '../../engine/tempStore.js';

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed. Use POST /api/payment/check-order.' });
  }

  const keyId = process.env.RAZORPAY_KEY_ID || process.env.VITE_RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;

  if (!keyId || !keySecret) {
    return res.status(503).json({
      error: 'Razorpay credentials are not configured on the server.',
    });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const { orderId, auditId, sealedAudit: clientSealed } = body;

    if (!orderId) {
      return res.status(400).json({ error: 'Missing orderId' });
    }

    const authHeader = Buffer.from(`${keyId}:${keySecret}`).toString('base64');
    const paymentsRes = await fetch(
      `https://api.razorpay.com/v1/orders/${encodeURIComponent(orderId)}/payments`,
      {
        method: 'GET',
        headers: {
          Authorization: `Basic ${authHeader}`,
        },
        signal: AbortSignal.timeout(8000),
      }
    );

    const paymentsData = await paymentsRes.json();
    if (!paymentsRes.ok) {
      return res.status(400).json({
        error: paymentsData?.error?.description || 'Could not check Razorpay order status',
      });
    }

    const items = Array.isArray(paymentsData.items) ? paymentsData.items : [];
    const paidPayment = items.find(
      (p) => p.status === 'captured' || p.status === 'authorized'
    );

    if (!paidPayment) {
      return res.status(200).json({
        paid: false,
        unlocked: false,
        status: items[0]?.status || 'created',
      });
    }

    let sealed = clientSealed;
    if (!sealed) {
      const orderRec = await getTempOrder(orderId);
      sealed = orderRec?.sealedAudit;
    }
    if (!sealed && auditId) {
      const auditRec = await getTempAudit(auditId);
      sealed = auditRec?.sealedAudit;
    }

    if (!sealed) {
      return res.status(404).json({
        paid: true,
        unlocked: false,
        paymentId: paidPayment.id,
        error: 'Payment confirmed, but temporary audit payload expired. Re-run audit or contact support.',
      });
    }

    const fullAudit = unsealReport(sealed);

    return res.status(200).json({
      paid: true,
      unlocked: true,
      audit: {
        ...fullAudit,
        locked: false,
        payment: {
          paid: true,
          amountInr: AUDIT_PRICE_INR,
          orderId,
          paymentId: paidPayment.id,
          verifiedAt: new Date().toISOString(),
        },
      },
    });
  } catch (err) {
    return res.status(400).json({
      error: err.message || 'Failed to verify Razorpay order payment status',
    });
  }
}

