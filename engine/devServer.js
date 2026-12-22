import express from 'express';
import cors from 'cors';
import { existsSync } from 'node:fs';
import path from 'node:path';
import healthHandler from '../api/health.js';
import auditHandler from '../api/audit.js';
import createOrderHandler from '../api/payment/create-order.js';
import verifyPaymentHandler from '../api/payment/verify.js';
import checkOrderHandler from '../api/payment/check-order.js';

const envLocalPath = path.resolve(import.meta.dirname, '..', '.env.local');
if (existsSync(envLocalPath) && typeof process.loadEnvFile === 'function') {
  process.loadEnvFile(envLocalPath);
}

const app = express();
const PORT = Number(process.env.PORT || 4001);

app.use(cors());
app.use(express.json({ limit: '2mb' }));

app.all('/api/health', (req, res) => healthHandler(req, res));
app.all('/api/audit', (req, res) => auditHandler(req, res));
app.all('/api/payment/create-order', (req, res) => createOrderHandler(req, res));
app.all('/api/payment/verify', (req, res) => verifyPaymentHandler(req, res));
app.all('/api/payment/check-order', (req, res) => checkOrderHandler(req, res));

app.listen(PORT, '127.0.0.1', () => {
  console.log(`RankStack local API listening on http://127.0.0.1:${PORT}`);
});
