import crypto from 'node:crypto';

function avg(nums) {
  if (!nums.length) return 0;
  return Math.round(nums.reduce((a, b) => a + b, 0) / nums.length);
}

function buildRecommendedRobots(origin) {
  return `# Optimised robots.txt for SEO & AI Search (GEO)
# Separates AI search citation bots from training bots (RFC 9309 compliant)

User-agent: Googlebot
Allow: /
Disallow: /admin/
Disallow: /api/

User-agent: Bingbot
Allow: /
Disallow: /admin/
Disallow: /api/

User-agent: OAI-SearchBot
Allow: /
Disallow: /admin/
Disallow: /api/

User-agent: Claude-SearchBot
Allow: /
Disallow: /admin/
Disallow: /api/

User-agent: PerplexityBot
Allow: /
Disallow: /admin/
Disallow: /api/

# Optional: restrict model-training-only crawlers while keeping search visibility
User-agent: GPTBot
Disallow: /

User-agent: ClaudeBot
Disallow: /

User-agent: Google-Extended
Disallow: /

User-agent: *
Allow: /
Disallow: /admin/
Disallow: /api/

Sitemap: ${origin}/sitemap.xml
`;
}

function buildSuggestedSchema(yourPage, missingTypes) {
  const origin = new URL(yourPage.finalUrl).origin;
  const graph = [
    {
      '@type': 'Organization',
      name: yourPage.hostname,
      url: origin,
    },
  ];

  if (missingTypes.includes('FAQPage') || yourPage.schema.faqCount === 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: `How does ${yourPage.hostname} work?`,
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Replace this answer with the exact visible FAQ copy on your page.',
          },
        },
      ],
    });
  }

  if (missingTypes.includes('SoftwareApplication') || missingTypes.includes('Product')) {
    graph.push({
      '@type': 'SoftwareApplication',
      name: yourPage.metadata.title || yourPage.hostname,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      url: yourPage.finalUrl,
    });
  }

  return JSON.stringify(
    {
      '@context': 'https://schema.org',
      '@graph': graph,
    },
    null,
    2
  );
}

function buildMarkdownExport(audit) {
  const lines = [
    `# RankStack SEO & GEO Gap Report`,
    ``,
    `- **Your URL:** ${audit.yourPage.finalUrl}`,
    `- **Competitors:** ${audit.competitors.map((c) => c.finalUrl).join(', ')}`,
    `- **Generated:** ${audit.createdAt}`,
    `- **Overall Parity Score:** ${audit.scores.overallParity} / 100`,
    ``,
    `## Pillar Breakdown`,
    ``,
    `| Pillar | Your Score | Competitor Avg |`,
    `|---|---:|---:|`,
    ...audit.scores.pillars.map((p) => `| ${p.label} | ${p.yours}% | ${p.competitor}% |`),
    ``,
    `## Prioritised Checks & Fixes`,
    ``,
    `| Priority | Category | Check | Your Page | Competitors | Fix Guidance |`,
    `|---|---|---|---|---|---|`,
    ...audit.checks.map(
      (c) =>
        `| ${c.priority} | ${c.category} | ${c.check} | ${c.yourValue} | ${c.competitorValue} | ${c.fixGuidance} |`
    ),
  ];
  return lines.join('\n');
}

export function buildGapReport(yourPage, competitors) {
  const compWordAvg = avg(competitors.map((c) => c.structure.wordCount));
  const compH2Avg = avg(competitors.map((c) => c.structure.h2Count));
  const compQuestionAvg = avg(competitors.map((c) => c.structure.questionHeadings));
  const compTableMax = Math.max(...competitors.map((c) => c.structure.tableCount), 0);
  const compListAvg = avg(competitors.map((c) => c.structure.listCount));
  const compSchemaUnion = [...new Set(competitors.flatMap((c) => c.schema.types))];
  const compHasFaq = competitors.some((c) => c.schema.types.includes('FAQPage'));
  const compHasLead = competitors.some((c) => c.structure.hasDirectAnswerLead);
  const compHasOg = competitors.some((c) => Boolean(c.metadata.ogImage && c.metadata.ogTitle));

  const missingSchemaTypes = compSchemaUnion.filter((t) => !yourPage.schema.types.includes(t));

  const searchBotsBlocked = yourPage.technical.robots.searchBots.filter((b) => !b.allowed);
  const compSearchBotsOk = competitors.every((c) =>
    c.technical.robots.searchBots.every((b) => b.allowed)
  );

  const checks = [];

  const addCheck = ({ category, check, yourValue, competitorValue, passed, priorityIfGap, fixGuidance }) => {
    checks.push({
      id: `${category}-${check}`.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      category,
      check,
      yourValue,
      competitorValue,
      status: passed ? 'pass' : 'gap',
      priority: passed ? 'Passed' : priorityIfGap,
      fixGuidance: passed ? 'Looks solid — maintain current signal.' : fixGuidance,
    });
  };

  // 1. Structure
  addCheck({
    category: 'Structure',
    check: 'Single descriptive H1 tag',
    yourValue:
      yourPage.structure.h1Count === 1
        ? `1 H1 ("${yourPage.structure.h1Text.slice(0, 42)}")`
        : `${yourPage.structure.h1Count} H1 tags`,
    competitorValue: `${competitors.map((c) => c.structure.h1Count).join(' / ')} H1`,
    passed: yourPage.structure.h1Count === 1 && yourPage.structure.h1Text.length >= 10,
    priorityIfGap: 'High',
    fixGuidance:
      yourPage.structure.h1Count === 0
        ? 'Add one clear descriptive H1 matching primary buyer intent.'
        : 'Consolidate to a single primary H1 tag on the page.',
  });

  addCheck({
    category: 'Structure',
    check: 'Section structure (H2 headings)',
    yourValue: `${yourPage.structure.h2Count} H2 sections`,
    competitorValue: `Avg ${compH2Avg} H2 sections`,
    passed: yourPage.structure.h2Count >= Math.max(3, Math.floor(compH2Avg * 0.7)),
    priorityIfGap: 'Medium',
    fixGuidance: `Expand your page into clear topical H2 sections (competitors average ${compH2Avg}).`,
  });

  addCheck({
    category: 'Structure',
    check: 'Content depth (word count)',
    yourValue: `${yourPage.structure.wordCount} words`,
    competitorValue: `Avg ${compWordAvg} words`,
    passed: yourPage.structure.wordCount >= Math.max(250, Math.floor(compWordAvg * 0.65)),
    priorityIfGap: yourPage.structure.wordCount < 250 ? 'High' : 'Medium',
    fixGuidance: `Close the depth gap by adding concrete explanations, examples, or specs (competitors average ${compWordAvg} words).`,
  });

  // 2. Metadata
  const titleLen = yourPage.metadata.titleLength;
  addCheck({
    category: 'Metadata',
    check: 'Title tag length (30–65 chars)',
    yourValue: titleLen ? `${titleLen} chars` : 'Missing title',
    competitorValue: `Avg ${avg(competitors.map((c) => c.metadata.titleLength))} chars`,
    passed: titleLen >= 30 && titleLen <= 65,
    priorityIfGap: titleLen === 0 ? 'High' : 'Medium',
    fixGuidance: 'Write a concise 35–60 character <title> targeting your core topic upfront.',
  });

  const descLen = yourPage.metadata.metaDescriptionLength;
  addCheck({
    category: 'Metadata',
    check: 'Meta description (70–160 chars)',
    yourValue: descLen ? `${descLen} chars` : 'Missing description',
    competitorValue: `Avg ${avg(competitors.map((c) => c.metadata.metaDescriptionLength))} chars`,
    passed: descLen >= 70 && descLen <= 165,
    priorityIfGap: 'Medium',
    fixGuidance: 'Add a compelling 110–155 character meta description summarising value and proof.',
  });

  addCheck({
    category: 'Metadata',
    check: 'Canonical URL & indexability',
    yourValue:
      yourPage.metadata.canonical && !yourPage.technical.blockedByRobotsHeader
        ? 'Canonical set, indexable'
        : yourPage.technical.blockedByRobotsHeader
          ? 'Blocked (noindex detected)'
          : 'Missing canonical link',
    competitorValue: competitors.every((c) => Boolean(c.metadata.canonical))
      ? 'Canonical set'
      : 'Mixed canonicals',
    passed: Boolean(yourPage.metadata.canonical) && !yourPage.technical.blockedByRobotsHeader,
    priorityIfGap: yourPage.technical.blockedByRobotsHeader ? 'High' : 'Medium',
    fixGuidance: yourPage.technical.blockedByRobotsHeader
      ? 'Remove noindex directives from meta robots or X-Robots-Tag headers.'
      : 'Add <link rel="canonical" href="..."> pointing to this page URL.',
  });

  addCheck({
    category: 'Metadata',
    check: 'Open Graph social preview tags',
    yourValue:
      yourPage.metadata.ogTitle && yourPage.metadata.ogImage
        ? 'og:title & og:image set'
        : !yourPage.metadata.ogImage
          ? 'og:image missing'
          : 'Incomplete OG tags',
    competitorValue: compHasOg ? 'Complete OG tags' : 'Partial OG tags',
    passed: Boolean(yourPage.metadata.ogTitle && yourPage.metadata.ogDescription && yourPage.metadata.ogImage),
    priorityIfGap: 'Low',
    fixGuidance: 'Add og:title, og:description, and a 1200×630 og:image for clean link cards.',
  });

  // 3. Structured Data
  addCheck({
    category: 'Structured Data',
    check: 'JSON-LD schema types coverage',
    yourValue: yourPage.schema.types.length ? yourPage.schema.types.join(', ') : 'None detected',
    competitorValue: compSchemaUnion.length ? compSchemaUnion.join(', ') : 'None detected',
    passed: yourPage.schema.types.length > 0 && missingSchemaTypes.length === 0,
    priorityIfGap: missingSchemaTypes.length > 0 ? 'High' : 'Medium',
    fixGuidance: missingSchemaTypes.length
      ? `Add missing JSON-LD schema types competitors use: ${missingSchemaTypes.join(', ')}.`
      : 'Add valid Organization and Product/SoftwareApplication JSON-LD schema.',
  });

  addCheck({
    category: 'Structured Data',
    check: 'FAQPage structured data',
    yourValue: yourPage.schema.types.includes('FAQPage')
      ? `Present (${yourPage.schema.faqCount} items)`
      : 'Not detected',
    competitorValue: compHasFaq ? 'Present on competitor' : 'Not detected',
    passed: yourPage.schema.types.includes('FAQPage') || !compHasFaq,
    priorityIfGap: 'High',
    fixGuidance: 'Add FAQPage JSON-LD schema matching real visible buyer FAQs on the page.',
  });

  // 4. AI & GEO Clarity
  addCheck({
    category: 'AI & GEO',
    check: 'Direct-answer lead summary',
    yourValue: yourPage.structure.hasDirectAnswerLead
      ? 'Concise upfront summary'
      : 'Missing or buried summary',
    competitorValue: compHasLead ? 'Clear lead summary' : 'Varies',
    passed: yourPage.structure.hasDirectAnswerLead,
    priorityIfGap: 'High',
    fixGuidance: 'Place a crisp 2–3 sentence direct answer immediately below your H1 so AI engines can quote it.',
  });

  addCheck({
    category: 'AI & GEO',
    check: 'Question-shaped H2/H3 headings',
    yourValue: `${yourPage.structure.questionHeadings} question headings`,
    competitorValue: `Avg ${compQuestionAvg} question headings`,
    passed: yourPage.structure.questionHeadings >= Math.max(1, compQuestionAvg),
    priorityIfGap: 'Medium',
    fixGuidance: 'Frame key H2/H3 sections around customer follow-up questions (How, What, Why, Pricing).',
  });

  addCheck({
    category: 'AI & GEO',
    check: 'HTML tables & structured lists',
    yourValue: `${yourPage.structure.tableCount} tables, ${yourPage.structure.listCount} lists`,
    competitorValue: `Up to ${compTableMax} tables, avg ${compListAvg} lists`,
    passed:
      (compTableMax === 0 || yourPage.structure.tableCount > 0) &&
      yourPage.structure.listCount >= Math.max(1, Math.floor(compListAvg * 0.6)),
    priorityIfGap: compTableMax > 0 && yourPage.structure.tableCount === 0 ? 'High' : 'Medium',
    fixGuidance: 'Use real HTML <table> comparisons and scannable bullet lists instead of dense prose blocks.',
  });

  // 5. Technical & Bot Access
  addCheck({
    category: 'Technical & Bots',
    check: 'Core content in initial raw HTML (SSR)',
    yourValue: yourPage.technical.ssrRendered
      ? `SSR HTML (${yourPage.structure.wordCount} words)`
      : 'JS shell / thin raw HTML',
    competitorValue: competitors.every((c) => c.technical.ssrRendered) ? 'SSR HTML' : 'Mixed',
    passed: yourPage.technical.ssrRendered,
    priorityIfGap: 'High',
    fixGuidance: 'Pre-render or server-render critical page copy into initial HTML so search and AI bots do not miss it.',
  });

  addCheck({
    category: 'Technical & Bots',
    check: 'AI search bots allowed (OAI-SearchBot, Claude-SearchBot, PerplexityBot)',
    yourValue:
      searchBotsBlocked.length === 0
        ? 'All search bots allowed'
        : `Blocked: ${searchBotsBlocked.map((b) => b.bot).join(', ')}`,
    competitorValue: compSearchBotsOk ? 'All search bots allowed' : 'Some restricted',
    passed: searchBotsBlocked.length === 0,
    priorityIfGap: 'High',
    fixGuidance: `Unblock ${searchBotsBlocked.map((b) => b.bot).join(', ')} in robots.txt so AI search engines can cite your page.`,
  });

  // Sort checks: High -> Medium -> Low -> Passed
  const rankOrder = { High: 0, Medium: 1, Low: 2, Passed: 3 };
  checks.sort((a, b) => rankOrder[a.priority] - rankOrder[b.priority]);

  // Pillar score calculations
  const scoreCategory = (catName) => {
    const items = checks.filter((c) => c.category === catName);
    if (!items.length) return 100;
    const passed = items.filter((c) => c.status === 'pass').length;
    return Math.round((passed / items.length) * 100);
  };

  const scoreCompetitorPillar = (fn) => avg(competitors.map(fn));

  const pillars = [
    {
      label: 'Structure',
      yours: scoreCategory('Structure'),
      competitor: scoreCompetitorPillar((c) => {
        let s = 0;
        if (c.structure.h1Count === 1) s += 34;
        if (c.structure.h2Count >= 3) s += 33;
        if (c.structure.wordCount >= 300) s += 33;
        return s;
      }),
    },
    {
      label: 'Metadata',
      yours: scoreCategory('Metadata'),
      competitor: scoreCompetitorPillar((c) => {
        let s = 0;
        if (c.metadata.titleLength >= 30 && c.metadata.titleLength <= 65) s += 25;
        if (c.metadata.metaDescriptionLength >= 70 && c.metadata.metaDescriptionLength <= 165) s += 25;
        if (c.metadata.canonical) s += 25;
        if (c.metadata.ogTitle && c.metadata.ogImage) s += 25;
        return s;
      }),
    },
    {
      label: 'Structured Data',
      yours: scoreCategory('Structured Data'),
      competitor: scoreCompetitorPillar((c) => {
        let s = 0;
        if (c.schema.types.length > 0) s += 60;
        if (c.schema.types.includes('FAQPage')) s += 40;
        return s;
      }),
    },
    {
      label: 'AI & GEO',
      yours: scoreCategory('AI & GEO'),
      competitor: scoreCompetitorPillar((c) => {
        let s = 0;
        if (c.structure.hasDirectAnswerLead) s += 35;
        if (c.structure.questionHeadings >= 1) s += 35;
        if (c.structure.listCount >= 1 || c.structure.tableCount >= 1) s += 30;
        return s;
      }),
    },
    {
      label: 'Technical & Bots',
      yours: scoreCategory('Technical & Bots'),
      competitor: scoreCompetitorPillar((c) => {
        let s = 0;
        if (c.technical.ssrRendered) s += 50;
        if (c.technical.robots.searchBots.every((b) => b.allowed)) s += 50;
        return s;
      }),
    },
  ];

  const overallParity = avg(pillars.map((p) => p.yours));
  const competitorOverall = avg(pillars.map((p) => p.competitor));
  const gapsCount = checks.filter((c) => c.status === 'gap').length;
  const passedCount = checks.filter((c) => c.status === 'pass').length;

  const audit = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    yourPage,
    competitors,
    scores: {
      overallParity,
      competitorOverall,
      pillars,
    },
    summary: {
      totalChecks: checks.length,
      gapsCount,
      passedCount,
      highPriorityCount: checks.filter((c) => c.priority === 'High').length,
      mediumPriorityCount: checks.filter((c) => c.priority === 'Medium').length,
      missingSchemaTypes,
    },
    checks,
    assets: {
      recommendedRobotsTxt: buildRecommendedRobots(new URL(yourPage.finalUrl).origin),
      suggestedJsonLd: buildSuggestedSchema(yourPage, missingSchemaTypes),
    },
  };

  audit.assets.markdownReport = buildMarkdownExport(audit);
  return audit;
}

