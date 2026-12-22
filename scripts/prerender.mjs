import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT_DIR = path.resolve(import.meta.dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const SSR_DIR = path.join(ROOT_DIR, 'dist-ssr');
const SITE_ORIGIN = 'https://rankstack.screamingpancakes.online';

const ROUTES = [
  {
    path: '/',
    title: 'RankStack — SEO & GEO Gap Audit | Find What Matters First',
    description:
      'Compare your page against top competitors across SEO and AI search (GEO). Spot missing headings, schema, and AI crawler gaps with a prioritised fix list.',
  },
  {
    path: '/app',
    title: 'RankStack App — Live SEO & GEO Gap Engine',
    description:
      'Run live side-by-side SEO and GEO page comparisons against competitors, inspect AI crawler access, and export fixes.',
  },
  {
    path: '/sample-report',
    title: 'Sample Gap Report — RankStack SEO & GEO Audit',
    description:
      'Explore an example RankStack side-by-side SEO and GEO audit report comparing page structure, metadata, schema, and AI answer clarity.',
  },
  {
    path: '/seo-geo',
    title: 'SEO & GEO Guide — How Search and AI Citations Overlap | RankStack',
    description:
      'Learn how traditional SEO and Generative Engine Optimisation (GEO) work together, which bots matter, and what page signals drive both.',
  },
  {
    path: '/pricing',
    title: 'Pricing — Free & Pro Plans | RankStack',
    description:
      'Start with a free page-vs-competitor SEO & GEO audit. Join the waitlist for Pro features including AI crawler checks and monthly tracking.',
  },
  {
    path: '/about',
    title: 'About RankStack — A Screaming Pancakes Product',
    description:
      'Why we are building RankStack: helping website owners see where competitors are ahead in SEO and AI search and what to fix first.',
  },
  {
    path: '/contact',
    title: 'Contact — RankStack SEO & GEO Engine',
    description:
      'Reach out to the RankStack team at Screaming Pancakes for Pro early access, feedback, or support.',
  },
  {
    path: '/privacy',
    title: 'Privacy Policy — RankStack',
    description:
      'How RankStack handles public URLs submitted for audits, contact inquiries, and waitlist emails.',
  },
  {
    path: '/terms',
    title: 'Terms of Service — RankStack',
    description:
      'Terms governing your use of the RankStack SEO and GEO page comparison site and diagnostic reports.',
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

