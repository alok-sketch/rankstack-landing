import * as cheerio from 'cheerio';
import { analyzeRobots } from './robotsAnalyzer.js';

const QUESTION_PREFIX_RE = /^(how|what|why|when|where|which|who|can|do|does|is|are|should|will)\b/i;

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

export async function analyzePage(url) {
  const start = Date.now();
  const [pageRes, robots] = await Promise.all([
    fetch(url, {
      redirect: 'follow',
      headers: {
        'User-Agent':
          'Mozilla/5.0 (compatible; RankStackBot/1.0; +https://rankstack.screamingpancakes.online)',
        Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
      },
      signal: AbortSignal.timeout(12000),
    }),
    analyzeRobots(url),
  ]);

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
  const canonical = ($('link[rel="canonical"]').attr('href') || '').trim();
  const metaRobots = ($('meta[name="robots"]').attr('content') || '').trim();
  const ogTitle = ($('meta[property="og:title"]').attr('content') || '').trim();
  const ogDescription = ($('meta[property="og:description"]').attr('content') || '').trim();
  const ogImage = ($('meta[property="og:image"]').attr('content') || '').trim();
  const twitterCard = ($('meta[name="twitter:card"]').attr('content') || '').trim();
  const htmlLang = ($('html').attr('lang') || '').trim();

  // Structured data before stripping scripts
  const schema = extractJsonLd($);

  // Clone body text cleanly without script/style/noscript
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

  // Direct answer lead check: first non-empty paragraphs near top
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
  const originHost = new URL(finalUrl).hostname;
  $('a[href]').each((_, el) => {
    const href = ($(el).attr('href') || '').trim();
    if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) return;
    try {
      const resolved = new URL(href, finalUrl);
      if (resolved.hostname === originHost) internalLinks += 1;
      else externalLinks += 1;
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

  const isJsShellOnly = wordCount < 60 && ($('#root').length > 0 || $('#app').length > 0 || $('#__next').length > 0);
  const blockedByRobotsHeader = /noindex/i.test(metaRobots) || /noindex/i.test(xRobotsTag);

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
      canonical,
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
      blockedByRobotsHeader,
      robots,
    },
  };
}

