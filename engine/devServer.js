import express from 'express';
import cors from 'cors';
import healthHandler from '../api/health.js';
import auditHandler from '../api/audit.js';
import createOrderHandler from '../api/payment/create-order.js';
import verifyPaymentHandler from '../api/payment/verify.js';

const app = express();
const PORT = Number(process.env.PORT || 4001);

app.use(cors());
app.use(express.json({ limit: '2mb' }));

app.all('/api/health', (req, res) => healthHandler(req, res));
app.all('/api/audit', (req, res) => auditHandler(req, res));
app.all('/api/payment/create-order', (req, res) => createOrderHandler(req, res));
app.all('/api/payment/verify', (req, res) => verifyPaymentHandler(req, res));

app.listen(PORT, '127.0.0.1', () => {
  console.log(`RankStack local API listening on http://127.0.0.1:${PORT}`);
});
