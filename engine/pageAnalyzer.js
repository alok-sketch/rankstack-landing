import * as cheerio from 'cheerio';
import { analyzeRobots } from './robotsAnalyzer.js';
import { validatePublicUrl } from './urlSafety.js';

const QUESTION_PREFIX_RE = /^(how|what|why|when|where|which|who|can|do|does|is|are|should|will)\b/i;

function normalizeComparableUrl(rawUrl) {
  try {
    const u = new URL(rawUrl);
    u.hash = '';
    const pathname = u.pathname === '/' ? '/' : u.pathname.replace(/\/+$/, '');
    return `${u.protocol}//${u.hostname.toLowerCase()}${pathname}${u.search}`;
  } catch {
    return String(rawUrl || '').trim();
  }
}

function extractJsonLd($) {
  const types = [];
  let invalidBlocks = 0;
  let faqCount = 0;

  $('script[type="application/ld+json"]').each((_, el) => {
    const raw = $(el).contents().text().trim();
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw);
      const collect = (node) => {
        if (!node || typeof node !== 'object') return;
        if (Array.isArray(node)) {
          node.forEach(collect);
          return;
        }
        if (node['@type']) {
          const t = Array.isArray(node['@type']) ? node['@type'] : [node['@type']];
          t.forEach((item) => {
            if (item && !types.includes(item)) types.push(item);
          });
          if (t.includes('FAQPage') && Array.isArray(node.mainEntity)) {
            faqCount += node.mainEntity.length;
          }
        }
        if (Array.isArray(node['@graph'])) {
          node['@graph'].forEach(collect);
        }
      };
      collect(parsed);
    } catch {
      invalidBlocks += 1;
    }
  });

  return { types, invalidBlocks, faqCount };
}

async function probeUrlStatus(targetUrl, timeoutMs = 2500) {
  try {
    await validatePublicUrl(targetUrl);
  } catch (err) {
    return { ok: false, status: 0, error: err.message, blockedOrUnverified: true };
  }

  const headers = {
    'User-Agent': 'Mozilla/5.0 (compatible; RankStackBot/1.0; +https://rankstack.screamingpancakes.online)',
    Accept: 'text/html,application/xhtml+xml,*/*;q=0.8',
  };

  try {
    let res = await fetch(targetUrl, {
      method: 'HEAD',
      redirect: 'follow',
      headers,
      signal: AbortSignal.timeout(timeoutMs),
    });
    if (res.status === 405 || res.status === 501) {
      res = await fetch(targetUrl, {
        method: 'GET',
        redirect: 'follow',
        headers,
        signal: AbortSignal.timeout(timeoutMs),
      });
    }
    const status = res.status;
    const isBroken = status === 404 || status === 410 || status >= 500;
    const isBotRestricted = status === 401 || status === 403 || status === 429;
    return { ok: status >= 200 && status < 400, status, isBroken, isBotRestricted };
  } catch (err) {
    return { ok: false, status: 0, isBroken: true, error: err.name === 'TimeoutError' ? 'Timeout' : err.message };
  }
}

async function checkSampledLinks(links) {
  if (!links.length) {
    return { checkedCount: 0, brokenLinks: [], restrictedLinks: [] };
  }
  const sample = links.slice(0, 10);
  const results = await Promise.all(
    sample.map(async (link) => {
      const probe = await probeUrlStatus(link.url, 2500);
      return { ...link, ...probe };
    })
  );

  return {
    checkedCount: sample.length,
    brokenLinks: results.filter((r) => r.isBroken).map(({ url, status, text, type, error }) => ({
      url,
      status,
      text,
      type,
      error: error || `HTTP ${status}`,
    })),
    restrictedLinks: results
      .filter((r) => r.isBotRestricted)
      .map(({ url, status, text, type }) => ({ url, status, text, type })),
  };
}

export async function analyzePage(url, options = {}) {
  const { checkLinks = false } = options;
  const start = Date.now();
  let pageRes;
  let robots;
  try {
    [pageRes, robots] = await Promise.all([
      fetch(url, {
        redirect: 'follow',
        headers: {
          'User-Agent':
            'Mozilla/5.0 (compatible; RankStackBot/1.0; +https://rankstack.screamingpancakes.online)',
          Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        },
        signal: AbortSignal.timeout(7500),
      }),
      analyzeRobots(url),
    ]);
  } catch (err) {
    const detail = err.cause?.code || err.cause?.message || err.message;
    throw new Error(`Failed to fetch ${url}: ${detail}`);
  }

  const responseTimeMs = Date.now() - start;
  const contentType = pageRes.headers.get('content-type') || '';
  if (!pageRes.ok) {
    throw new Error(`HTTP ${pageRes.status} while fetching ${url}`);
  }
  if (!contentType.includes('text/html') && !contentType.includes('application/xhtml')) {
    throw new Error(`URL did not return HTML (${contentType || 'unknown type'})`);
  }

  const html = await pageRes.text();
  const finalUrl = pageRes.url || url;
  const xRobotsTag = pageRes.headers.get('x-robots-tag') || '';

  const $ = cheerio.load(html);

  // Metadata
  const title = $('head title').first().text().replace(/\s+/g, ' ').trim();
  const metaDescription = (
    $('meta[name="description"]').attr('content') ||
    $('meta[property="description"]').attr('content') ||
    ''
  )
    .replace(/\s+/g, ' ')
    .trim();
  const canonicalRaw = ($('link[rel="canonical"]').attr('href') || '').trim();
  const canonicalCount = $('link[rel="canonical"]').length;
  let canonicalResolved = '';
  if (canonicalRaw) {
    try {
      canonicalResolved = new URL(canonicalRaw, finalUrl).href;
    } catch {
      canonicalResolved = canonicalRaw;
    }
  }

  const metaRobots = ($('meta[name="robots"]').attr('content') || '').trim();
  const metaGooglebot = ($('meta[name="googlebot"]').attr('content') || '').trim();
  const metaBingbot = ($('meta[name="bingbot"]').attr('content') || '').trim();
  const ogTitle = ($('meta[property="og:title"]').attr('content') || '').trim();
  const ogDescription = ($('meta[property="og:description"]').attr('content') || '').trim();
  const ogImage = ($('meta[property="og:image"]').attr('content') || '').trim();
  const twitterCard = ($('meta[name="twitter:card"]').attr('content') || '').trim();
  const htmlLang = ($('html').attr('lang') || '').trim();

  // Structured data & JS-shell diagnostics before stripping scripts
  const schema = extractJsonLd($);
  const scriptTagCount = $('script[src]').length;
  const noscriptText = $('noscript').text().replace(/\s+/g, ' ').trim();
  const hasSpaMount = $('#root').length > 0 || $('#app').length > 0 || $('#__next').length > 0;
  const emptySpaContainer =
    ($('#root').length > 0 && $('#root').text().trim().length < 40) ||
    ($('#app').length > 0 && $('#app').text().trim().length < 40);

  $('script, style, noscript, svg').remove();

  const headings = [];
  $('h1, h2, h3').each((_, el) => {
    const tag = el.tagName.toUpperCase();
    const text = $(el).text().replace(/\s+/g, ' ').trim();
    if (text) {
      headings.push({
        tag,
        text: text.slice(0, 140),
        isQuestion: text.endsWith('?') || QUESTION_PREFIX_RE.test(text),
      });
    }
  });

  const h1List = headings.filter((h) => h.tag === 'H1');
  const h2List = headings.filter((h) => h.tag === 'H2');
  const h3List = headings.filter((h) => h.tag === 'H3');
  const questionHeadings = headings.filter((h) => h.tag !== 'H1' && h.isQuestion).length;

  const bodyText = $('body').text().replace(/\s+/g, ' ').trim();
  const words = bodyText ? bodyText.split(/\s+/).filter(Boolean) : [];
  const wordCount = words.length;

  const topParagraphs = [];
  $('p').each((_, el) => {
    if (topParagraphs.length >= 4) return;
    const t = $(el).text().replace(/\s+/g, ' ').trim();
    if (t.length >= 30) topParagraphs.push(t);
  });
  const firstLeadWords = topParagraphs[0] ? topParagraphs[0].split(/\s+/).length : 0;
  const hasDirectAnswerLead = firstLeadWords >= 14 && firstLeadWords <= 95;

  const tableCount = $('table').length;
  const listCount = $('ul, ol').length;

  let internalLinks = 0;
  let externalLinks = 0;
  const uniqueLinks = [];
  const seenLinkUrls = new Set();
  const originHost = new URL(finalUrl).hostname;

  $('a[href]').each((_, el) => {
    const href = ($(el).attr('href') || '').trim();
    if (
      !href ||
      href.startsWith('#') ||
      href.startsWith('mailto:') ||
      href.startsWith('tel:') ||
      href.startsWith('javascript:')
    ) {
      return;
    }
    try {
      const resolved = new URL(href, finalUrl);
      if (!['http:', 'https:'].includes(resolved.protocol)) return;
      const isInternal = resolved.hostname === originHost;
      if (isInternal) internalLinks += 1;
      else externalLinks += 1;

      const cleanHref = resolved.href.split('#')[0];
      if (!seenLinkUrls.has(cleanHref)) {
        seenLinkUrls.add(cleanHref);
        uniqueLinks.push({
          url: cleanHref,
          text: $(el).text().replace(/\s+/g, ' ').trim().slice(0, 60) || cleanHref,
          type: isInternal ? 'internal' : 'external',
        });
      }
    } catch {
      // ignore malformed href
    }
  });

  let imagesTotal = 0;
  let imagesMissingAlt = 0;
  $('img').each((_, el) => {
    imagesTotal += 1;
    const alt = $(el).attr('alt');
    if (alt === undefined || alt.trim() === '') imagesMissingAlt += 1;
  });

  // Indexing & canonical validation
  const robotsDirectives = [metaRobots, metaGooglebot, metaBingbot, xRobotsTag].filter(Boolean).join(', ');
  const hasNoindex = /\b(noindex|none)\b/i.test(robotsDirectives);
  const hasNofollow = /\b(nofollow|none)\b/i.test(robotsDirectives);

  let canonicalStatus = 'missing';
  let canonicalTargetProbe = null;
  if (canonicalResolved) {
    const matchesSelf = normalizeComparableUrl(canonicalResolved) === normalizeComparableUrl(finalUrl);
    if (matchesSelf) {
      canonicalStatus = canonicalCount > 1 ? 'duplicate' : 'self';
    } else {
      canonicalStatus = 'mismatch';
      canonicalTargetProbe = await probeUrlStatus(canonicalResolved, 4500);
    }
  }

  const isJsShellOnly =
    (wordCount < 60 && hasSpaMount) ||
    emptySpaContainer ||
    (/enable javascript|need to enable javascript/i.test(noscriptText) && wordCount < 80);

  const linkHealth = checkLinks
    ? await checkSampledLinks(uniqueLinks)
    : { checkedCount: 0, brokenLinks: [], restrictedLinks: [] };

  return {
    url,
    finalUrl,
    hostname: originHost,
    status: pageRes.status,
    responseTimeMs,
    isHttps: finalUrl.startsWith('https://'),
    htmlLang,
    metadata: {
      title,
      titleLength: title.length,
      metaDescription,
      metaDescriptionLength: metaDescription.length,
      canonical: canonicalResolved,
      canonicalRaw,
      canonicalCount,
      canonicalStatus,
      canonicalTargetStatus: canonicalTargetProbe?.status ?? null,
      metaRobots,
      xRobotsTag,
      ogTitle,
      ogDescription,
      ogImage,
      twitterCard,
    },
    structure: {
      h1Count: h1List.length,
      h1Text: h1List[0]?.text || '',
      h2Count: h2List.length,
      h3Count: h3List.length,
      questionHeadings,
      headings: headings.slice(0, 40),
      wordCount,
      tableCount,
      listCount,
      internalLinks,
      externalLinks,
      imagesTotal,
      imagesMissingAlt,
      hasDirectAnswerLead,
      leadSample: topParagraphs[0]?.slice(0, 220) || '',
    },
    schema,
    technical: {
      isJsShellOnly,
      ssrRendered: !isJsShellOnly && wordCount >= 80,
      scriptTagCount,
      emptySpaContainer,
      hasNoindex,
      hasNofollow,
      robotsDirectives,
      blockedByRobotsHeader: hasNoindex,
      linkHealth,
      robots,
    },
    _bodyTextLower: bodyText.slice(0, 25000).toLowerCase(),
  };
}
