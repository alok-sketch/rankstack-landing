import { AUDIT_PRICE_INR, AUDIT_PRICE_PAISE } from '../../engine/paymentSeal.js';
import { saveTempOrder } from '../../engine/tempStore.js';

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed. Use POST /api/payment/create-order.' });
  }

  const keyId = process.env.RAZORPAY_KEY_ID || process.env.VITE_RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;

  if (!keyId || !keySecret) {
    return res.status(503).json({
      error:
        'Razorpay is not configured yet. Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET to your environment variables.',
    });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const auditId = String(body.auditId || Date.now()).slice(0, 64);
    const sealedAudit = body.sealedAudit || null;

    const authHeader = Buffer.from(`${keyId}:${keySecret}`).toString('base64');
    const rzpRes = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        Authorization: `Basic ${authHeader}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: AUDIT_PRICE_PAISE,
        currency: 'INR',
        receipt: `rs_${auditId}`.slice(0, 40),
        notes: {
          product: 'RankStack SEO & GEO Audit',
          auditId,
          priceInr: String(AUDIT_PRICE_INR),
        },
      }),
      signal: AbortSignal.timeout(8000),
    });

    const orderData = await rzpRes.json();
    if (!rzpRes.ok) {
      return res.status(400).json({
        error: orderData?.error?.description || 'Failed to create Razorpay order',
      });
    }

    await saveTempOrder({
      orderId: orderData.id,
      auditId,
      sealedAudit,
    });

    return res.status(200).json({
      orderId: orderData.id,
      amount: orderData.amount,
      currency: orderData.currency,
      priceInr: AUDIT_PRICE_INR,
      keyId,
    });
  } catch (err) {
    return res.status(500).json({
      error: err.message || 'Could not reach Razorpay Orders API',
    });
  }
}

