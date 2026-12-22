import express from 'express';
import cors from 'cors';
import healthHandler from '../api/health.js';
import auditHandler from '../api/audit.js';

const app = express();
const PORT = Number(process.env.PORT || 4001);

app.use(cors());
app.use(express.json({ limit: '1mb' }));

app.all('/api/health', (req, res) => healthHandler(req, res));
app.all('/api/audit', (req, res) => auditHandler(req, res));

app.listen(PORT, '127.0.0.1', () => {
  console.log(`RankStack local API listening on http://127.0.0.1:${PORT}`);
});

