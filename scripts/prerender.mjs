import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT_DIR = path.resolve(import.meta.dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const SSR_DIR = path.join(ROOT_DIR, 'dist-ssr');
const SITE_ORIGIN = 'https://rankstack.screamingpancakes.online';

const ORG_NODE = {
  '@type': 'Organization',
  '@id': `${SITE_ORIGIN}/#organization`,
  name: 'RankStack',
  url: SITE_ORIGIN,
  brand: {
    '@type': 'Brand',
    name: 'RankStack — SEO & GEO Engine',
  },
  parentOrganization: {
    '@type': 'Organization',
    name: 'Screaming Pancakes',
  },
  logo: `${SITE_ORIGIN}/brand-logo.png`,
};

const WEBSITE_NODE = {
  '@type': 'WebSite',
  '@id': `${SITE_ORIGIN}/#website`,
  name: 'RankStack — SEO & GEO Engine',
  url: SITE_ORIGIN,
  publisher: { '@id': `${SITE_ORIGIN}/#organization` },
};

function makeBreadcrumbs(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_ORIGIN}${item.path}`,
    })),
  };
}

function makeArticle({ title, description, path: routePath, type = 'TechArticle' }) {
  return {
    '@type': type,
    headline: title,
    description,
    url: `${SITE_ORIGIN}${routePath}`,
    datePublished: '2026-12-22',
    dateModified: '2026-12-22',
    author: {
      '@type': 'Organization',
      name: 'Screaming Pancakes Engineering',
    },
    publisher: { '@id': `${SITE_ORIGIN}/#organization` },
    image: `${SITE_ORIGIN}/og-card.png`,
  };
}

const ROUTES = [
  {
    path: '/',
    title: 'RankStack — SEO & GEO Gap Audit | Find What Matters First',
    description:
      'Compare your page against top competitors across SEO and AI search (GEO). Spot missing headings, schema, and AI crawler gaps with a prioritised fix list.',
    schema: () => [
      ORG_NODE,
      WEBSITE_NODE,
      {
        '@type': 'SoftwareApplication',
        name: 'RankStack',
        url: `${SITE_ORIGIN}/app`,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        description:
          'Compare your page against top competitors across SEO and AI search (GEO) and get a prioritised fix list.',
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Is ranking guaranteed?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'No. Search rankings and AI citations depend on many external signals including domain authority, backlinks, and competition. RankStack guarantees clarity—showing you concrete page-level differences so you are never guessing what to improve next.',
            },
          },
          {
            '@type': 'Question',
            name: 'What data is collected?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Only the public URLs you enter and the publicly accessible HTML, metadata, headings, robots.txt rules, and structured data on those pages. We never require analytics logins or private site credentials.',
            },
          },
          {
            '@type': 'Question',
            name: 'Which sites work?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Any publicly accessible web page works—SaaS landing pages, marketing sites, product pages, documentation, and blog posts. Pages behind logins or paywalls cannot be fetched.',
            },
          },
          {
            '@type': 'Question',
            name: 'How long do results take?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Usually under 30 seconds. RankStack fetches your page and competitor pages in parallel, compares structural, schema, and AI bot signals, and assembles your prioritised fix list right in your browser.',
            },
          },
        ],
      },
    ],
  },
  {
    path: '/app',
    title: 'RankStack App — Live SEO & GEO Gap Engine',
    description:
      'Run live side-by-side SEO and GEO page comparisons against competitors, inspect AI crawler access, and export fixes.',
    schema: () => [
      ORG_NODE,
      WEBSITE_NODE,
      {
        '@type': 'WebApplication',
        name: 'RankStack Live Audit Engine',
        url: `${SITE_ORIGIN}/app`,
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Web',
        description:
          'Live side-by-side SEO and GEO competitor comparison tool inspecting structure, metadata, JSON-LD schema, and AI search bot access.',
      },
      makeBreadcrumbs([
        { name: 'Home', path: '/' },
        { name: 'Audit App', path: '/app' },
      ]),
    ],
  },
  {
    path: '/seo-geo',
    title: 'SEO & GEO Guide — How Search and AI Citations Overlap | RankStack',
    description:
      'Learn how traditional SEO and Generative Engine Optimisation (GEO) work together, which bots matter, and what page signals drive both.',
    schema: (r) => [
      ORG_NODE,
      WEBSITE_NODE,
      makeArticle({ title: r.title, description: r.description, path: r.path }),
      makeBreadcrumbs([
        { name: 'Home', path: '/' },
        { name: 'SEO & GEO Guide', path: '/seo-geo' },
      ]),
    ],
  },
  {
    path: '/visibility-guide',
    title: 'How to Be Visible Online on Google & AI Search | RankStack',
    description:
      'Step-by-step guide to getting your website found online across Google Search, AI Overviews, ChatGPT, and Perplexity without gimmicks.',
    schema: (r) => [
      ORG_NODE,
      WEBSITE_NODE,
      makeArticle({ title: r.title, description: r.description, path: r.path, type: 'Article' }),
      makeBreadcrumbs([
        { name: 'Home', path: '/' },
        { name: 'SEO & GEO Guide', path: '/seo-geo' },
        { name: 'How to be visible online', path: '/visibility-guide' },
      ]),
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'How do I make my website visible on both Google and AI search?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Start by ensuring your core page content is rendered in initial raw HTML, allow search bots (Googlebot, Bingbot, OAI-SearchBot, PerplexityBot, Claude-SearchBot) in robots.txt, write direct answers under question-shaped headings, and compare your page against top competitors to fix missing schema or depth.',
            },
          },
          {
            '@type': 'Question',
            name: 'Why is my business invisible online even with a good website?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Common invisible blockers include client-side-only JavaScript rendering (crawlers see an empty shell), missing canonical tags, vague headlines without buyer keywords, zero structured data, or blocking AI search bots at the CDN or robots.txt level.',
            },
          },
          {
            '@type': 'Question',
            name: 'How long does it take to see visibility improvements?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Technical fixes like unblocking bots, adding canonicals, and pre-rendering HTML can be indexed within days to a couple of weeks. Competitive ranking and AI citation gains typically build over 30–90 days as you close content gaps and earn brand mentions.',
            },
          },
        ],
      },
    ],
  },
  {
    path: '/seo-checklist',
    title: 'Technical SEO & GEO Audit Checklist | RankStack',
    description:
      'Complete page-level SEO and GEO checklist covering raw HTML rendering, metadata, JSON-LD schema, AI search crawlers, and content structure.',
    schema: (r) => [
      ORG_NODE,
      WEBSITE_NODE,
      makeArticle({ title: r.title, description: r.description, path: r.path }),
      makeBreadcrumbs([
        { name: 'Home', path: '/' },
        { name: 'SEO & GEO Guide', path: '/seo-geo' },
        { name: 'SEO & GEO Checklist', path: '/seo-checklist' },
      ]),
    ],
  },
  {
    path: '/ai-crawlers',
    title: 'AI Crawlers & robots.txt Guide for GEO Search | RankStack',
    description:
      'Learn how to separate AI search citation bots from model training bots in robots.txt and avoid RFC 9309 inheritance traps.',
    schema: (r) => [
      ORG_NODE,
      WEBSITE_NODE,
      makeArticle({ title: r.title, description: r.description, path: r.path }),
      makeBreadcrumbs([
        { name: 'Home', path: '/' },
        { name: 'SEO & GEO Guide', path: '/seo-geo' },
        { name: 'AI Crawlers & robots.txt', path: '/ai-crawlers' },
      ]),
    ],
  },
  {
    path: '/sample-report',
    title: 'Sample Gap Report — RankStack SEO & GEO Audit',
    description:
      'Explore an example RankStack side-by-side SEO and GEO audit report comparing page structure, metadata, schema, and AI answer clarity.',
    schema: (r) => [
      ORG_NODE,
      WEBSITE_NODE,
      { '@type': 'WebPage', name: r.title, description: r.description, url: `${SITE_ORIGIN}${r.path}` },
      makeBreadcrumbs([
        { name: 'Home', path: '/' },
        { name: 'Sample Report', path: '/sample-report' },
      ]),
    ],
  },
  {
    path: '/pricing',
    title: 'Pricing — Free & Pro Plans | RankStack',
    description:
      'Start with a free page-vs-competitor SEO & GEO audit. Join the waitlist for Pro features including AI crawler checks and monthly tracking.',
    schema: (r) => [
      ORG_NODE,
      WEBSITE_NODE,
      { '@type': 'WebPage', name: r.title, description: r.description, url: `${SITE_ORIGIN}${r.path}` },
      makeBreadcrumbs([
        { name: 'Home', path: '/' },
        { name: 'Pricing', path: '/pricing' },
      ]),
    ],
  },
  {
    path: '/about',
    title: 'About RankStack — A Screaming Pancakes Product',
    description:
      'Why we are building RankStack: helping website owners see where competitors are ahead in SEO and AI search and what to fix first.',
    schema: (r) => [
      ORG_NODE,
      WEBSITE_NODE,
      { '@type': 'AboutPage', name: r.title, description: r.description, url: `${SITE_ORIGIN}${r.path}` },
      makeBreadcrumbs([
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
      ]),
    ],
  },
  {
    path: '/contact',
    title: 'Contact — RankStack SEO & GEO Engine',
    description:
      'Contact RankStack directly at io.alokv@gmail.com for Pro early access, product feedback, or SEO and GEO support.',
    schema: (r) => [
      ORG_NODE,
      WEBSITE_NODE,
      { '@type': 'ContactPage', name: r.title, description: r.description, url: `${SITE_ORIGIN}${r.path}` },
      makeBreadcrumbs([
        { name: 'Home', path: '/' },
        { name: 'Contact', path: '/contact' },
      ]),
    ],
  },
  {
    path: '/privacy',
    title: 'Privacy Policy — RankStack',
    description:
      'How RankStack handles public URLs submitted for audits, contact inquiries, and waitlist emails.',
    schema: (r) => [
      ORG_NODE,
      WEBSITE_NODE,
      { '@type': 'WebPage', name: r.title, description: r.description, url: `${SITE_ORIGIN}${r.path}` },
    ],
  },
  {
    path: '/terms',
    title: 'Terms of Service — RankStack',
    description:
      'Terms governing your use of the RankStack SEO and GEO page comparison site and diagnostic reports.',
    schema: (r) => [
      ORG_NODE,
      WEBSITE_NODE,
      { '@type': 'WebPage', name: r.title, description: r.description, url: `${SITE_ORIGIN}${r.path}` },
    ],
  },
];

function escapeAttr(val) {
  return val.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

async function run() {
  const template = await readFile(path.join(DIST_DIR, 'index.html'), 'utf8');
  const serverEntryUrl = pathToFileURL(path.join(SSR_DIR, 'entry-server.js')).href;
  const { render } = await import(serverEntryUrl);

  for (const route of ROUTES) {
    const appHtml = render(route.path);
    const canonicalUrl = `${SITE_ORIGIN}${route.path}`;
    const jsonLd = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': route.schema(route),
    });

    let html = template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
    html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(route.title)}</title>`);
    html = html.replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
      `<meta name="description" content="${escapeAttr(route.description)}" />`
    );
    html = html.replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
      `<link rel="canonical" href="${canonicalUrl}" />`
    );
    html = html.replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:url" content="${canonicalUrl}" />`
    );
    html = html.replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:title" content="${escapeAttr(route.title)}" />`
    );
    html = html.replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:description" content="${escapeAttr(route.description)}" />`
    );
    html = html.replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
      `<meta name="twitter:title" content="${escapeAttr(route.title)}" />`
    );
    html = html.replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
      `<meta name="twitter:description" content="${escapeAttr(route.description)}" />`
    );
    html = html.replace(
      /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
      `<script type="application/ld+json">${jsonLd}</script>`
    );

    if (route.path === '/') {
      await writeFile(path.join(DIST_DIR, 'index.html'), html, 'utf8');
    } else {
      const routeDir = path.join(DIST_DIR, route.path.slice(1));
      await mkdir(routeDir, { recursive: true });
      await writeFile(path.join(routeDir, 'index.html'), html, 'utf8');
    }
    console.log(`Prerendered ${route.path}`);
  }

  await rm(SSR_DIR, { recursive: true, force: true });
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
