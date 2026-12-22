import { validatePublicUrl } from '../engine/urlSafety.js';
import { analyzePage } from '../engine/pageAnalyzer.js';
import { buildGapReport } from '../engine/gapEngine.js';
import { AUDIT_PRICE_INR, maskAuditReport, sealReport } from '../engine/paymentSeal.js';
import { saveTempAudit } from '../engine/tempStore.js';

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed. Use POST /api/audit.' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const { yourUrl, competitorUrls, gscData } = body;

    if (!Array.isArray(competitorUrls) || competitorUrls.length === 0) {
      return res.status(400).json({ error: 'Provide at least 1 competitor URL' });
    }
    if (competitorUrls.length > 3) {
      return res.status(400).json({ error: 'Maximum 3 competitor URLs per audit' });
    }

    const safeYourUrl = await validatePublicUrl(yourUrl);
    const safeCompetitorUrls = [];

    for (const rawComp of competitorUrls) {
      const validated = await validatePublicUrl(rawComp);
      if (validated.replace(/\/$/, '') === safeYourUrl.replace(/\/$/, '')) {
        return res.status(400).json({ error: 'Competitor URL must be different from your URL' });
      }
      if (!safeCompetitorUrls.includes(validated)) {
        safeCompetitorUrls.push(validated);
      }
    }

    const [yourPage, ...competitors] = await Promise.all([
      analyzePage(safeYourUrl, { checkLinks: true }),
      ...safeCompetitorUrls.map((u) => analyzePage(u, { checkLinks: false })),
    ]);

    const fullReport = buildGapReport(yourPage, competitors, gscData || null);
    const sealedAudit = sealReport(fullReport);
    await saveTempAudit(fullReport.id, sealedAudit);
    const maskedAudit = maskAuditReport(fullReport);

    return res.status(200).json({
      audit: {
        ...maskedAudit,
        sealedAudit,
      },
      locked: true,
      priceInr: AUDIT_PRICE_INR,
    });
  } catch (err) {
    return res.status(400).json({
      error: err.message || 'Failed to run live page audit',
    });
  }
}
