import crypto from 'node:crypto';

const EPHEMERAL_FALLBACK = crypto.randomBytes(32).toString('hex');

export const AUDIT_PRICE_INR = 19;
export const AUDIT_PRICE_PAISE = 1900;

function getSealKey() {
  const secret =
    process.env.AUDIT_SEAL_SECRET ||
    process.env.RAZORPAY_KEY_SECRET ||
    EPHEMERAL_FALLBACK;
  return crypto.createHash('sha256').update(secret).digest();
}

export function sealReport(audit) {
  const key = getSealKey();
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const plaintext = Buffer.from(JSON.stringify(audit), 'utf8');
  const encrypted = Buffer.concat([cipher.update(plaintext), cipher.final()]);
  const authTag = cipher.getAuthTag();
  return [
    iv.toString('base64url'),
    authTag.toString('base64url'),
    encrypted.toString('base64url'),
  ].join('.');
}

export function unsealReport(token) {
  if (!token || typeof token !== 'string') {
    throw new Error('Missing sealed report token');
  }
  const parts = token.split('.');
  if (parts.length !== 3) {
    throw new Error('Invalid sealed report token');
  }
  const [ivB64, tagB64, dataB64] = parts;
  const key = getSealKey();
  const iv = Buffer.from(ivB64, 'base64url');
  const authTag = Buffer.from(tagB64, 'base64url');
  const encrypted = Buffer.from(dataB64, 'base64url');

  const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
  decipher.setAuthTag(authTag);
  const decrypted = Buffer.concat([decipher.update(encrypted), decipher.final()]);
  return JSON.parse(decrypted.toString('utf8'));
}

function maskPage(page, isPrimary = false) {
  return {
    url: page.url,
    finalUrl: page.finalUrl,
    hostname: page.hostname,
    status: page.status,
    responseTimeMs: page.responseTimeMs,
    isHttps: page.isHttps,
    htmlLang: page.htmlLang,
    metadata: {
      title: 'Locked until ₹19 payment',
      titleLength: page.metadata.titleLength,
      metaDescription: 'Locked until ₹19 payment',
      metaDescriptionLength: page.metadata.metaDescriptionLength,
      canonical: '',
      canonicalStatus: page.metadata.canonicalStatus,
      canonicalCount: page.metadata.canonicalCount,
      canonicalTargetStatus: null,
      ogTitle: '',
      ogDescription: '',
      ogImage: '',
      twitterCard: '',
    },
    structure: {
      h1Count: page.structure.h1Count,
      h1Text: 'Locked until ₹19 payment',
      h2Count: page.structure.h2Count,
      h3Count: page.structure.h3Count,
      questionHeadings: page.structure.questionHeadings,
      headings: [],
      wordCount: page.structure.wordCount,
      tableCount: page.structure.tableCount,
      listCount: page.structure.listCount,
      internalLinks: page.structure.internalLinks,
      externalLinks: page.structure.externalLinks,
      imagesTotal: page.structure.imagesTotal,
      imagesMissingAlt: page.structure.imagesMissingAlt,
      hasDirectAnswerLead: page.structure.hasDirectAnswerLead,
      leadSample: '',
    },
    schema: {
      types: page.schema.types.length ? [`${page.schema.types.length} schema(s) detected`] : [],
      invalidBlocks: page.schema.invalidBlocks,
      faqCount: page.schema.faqCount,
    },
    technical: {
      isJsShellOnly: page.technical.isJsShellOnly,
      ssrRendered: page.technical.ssrRendered,
      scriptTagCount: page.technical.scriptTagCount,
      emptySpaContainer: page.technical.emptySpaContainer,
      hasNoindex: page.technical.hasNoindex,
      hasNofollow: page.technical.hasNofollow,
      robotsDirectives: '',
      blockedByRobotsHeader: page.technical.blockedByRobotsHeader,
      linkHealth: isPrimary
        ? {
            checkedCount: page.technical.linkHealth?.checkedCount || 0,
            brokenCount: page.technical.linkHealth?.brokenLinks?.length || 0,
            brokenLinks: [],
            restrictedLinks: [],
          }
        : { checkedCount: 0, brokenCount: 0, brokenLinks: [], restrictedLinks: [] },
      robots: {
        exists: page.technical.robots.exists,
        status: page.technical.robots.status,
        hasSitemapDirective: page.technical.robots.hasSitemapDirective,
        searchBots: [],
        trainingBots: [],
      },
    },
  };
}

export function maskAuditReport(audit) {
  return {
    id: audit.id,
    createdAt: audit.createdAt,
    locked: true,
    priceInr: AUDIT_PRICE_INR,
    yourPage: maskPage(audit.yourPage, true),
    competitors: audit.competitors.map((c) => maskPage(c, false)),
    gsc: audit.gsc
      ? {
          totalQueries: audit.gsc.totalQueries,
          totalImpressions: audit.gsc.totalImpressions,
          totalClicks: audit.gsc.totalClicks,
          strikingDistanceCount: audit.gsc.strikingDistanceCount,
          strikingDistance: [],
          lowCtrTop10: [],
        }
      : null,
    scores: audit.scores,
    summary: audit.summary,
    checks: audit.checks.map((c) => ({
      id: c.id,
      category: c.category,
      check: c.check,
      yourValue: 'Masked (₹19 to unlock)',
      competitorValue: 'Masked (₹19 to unlock)',
      status: c.status,
      priority: c.priority,
      confidence: c.confidence,
      fixGuidance: 'Unlock full report for ₹19 to view exact fix guidance and competitor values.',
    })),
    assets: {
      recommendedRobotsTxt: '# Masked — unlock full report for ₹19 to view tailored robots.txt',
      suggestedJsonLd: '// Masked — unlock full report for ₹19 to view tailored JSON-LD schema',
      markdownReport: '# Masked — unlock full report for ₹19 to export Markdown',
    },
  };
}

export function verifyRazorpaySignature({ orderId, paymentId, signature, secret }) {
  if (!orderId || !paymentId || !signature || !secret) return false;
  const expected = crypto
    .createHmac('sha256', secret)
    .update(`${orderId}|${paymentId}`)
    .digest('hex');

  const expectedBuf = Buffer.from(expected, 'utf8');
  const actualBuf = Buffer.from(String(signature), 'utf8');
  if (expectedBuf.length !== actualBuf.length) return false;
  return crypto.timingSafeEqual(expectedBuf, actualBuf);
}

