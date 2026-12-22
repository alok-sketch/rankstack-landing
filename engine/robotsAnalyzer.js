const SEARCH_BOTS = [
  'Googlebot',
  'Bingbot',
  'OAI-SearchBot',
  'Claude-SearchBot',
  'PerplexityBot',
];

const TRAINING_BOTS = ['GPTBot', 'ClaudeBot', 'Google-Extended', 'CCBot'];

function parseRobotsTxt(text, targetPath = '/') {
  const groups = {};
  let currentAgents = [];

  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.split('#')[0].trim();
    if (!line) {
      currentAgents = [];
      continue;
    }
    const colonIdx = line.indexOf(':');
    if (colonIdx === -1) continue;
    const directive = line.slice(0, colonIdx).trim().toLowerCase();
    const value = line.slice(colonIdx + 1).trim();

    if (directive === 'user-agent') {
      const agent = value.toLowerCase();
      if (!groups[agent]) groups[agent] = [];
      currentAgents.push(agent);
    } else if ((directive === 'allow' || directive === 'disallow') && currentAgents.length > 0) {
      for (const agent of currentAgents) {
        groups[agent].push({ type: directive, path: value });
      }
    }
  }

  const evaluateBot = (botName) => {
    const rules = groups[botName.toLowerCase()] || groups['*'] || [];
    if (rules.length === 0) return { allowed: true, source: 'default (no blocking rule)' };

    // Longest-match RFC 9309 evaluation
    let matched = null;
    for (const rule of rules) {
      if (rule.path === '' && rule.type === 'disallow') continue;
      if (targetPath.startsWith(rule.path)) {
        if (!matched || rule.path.length >= matched.path.length) {
          matched = rule;
        }
      }
    }
    const allowed = !matched || matched.type === 'allow';
    const source = groups[botName.toLowerCase()] ? `explicit ${botName} rule` : 'wildcard (*) rule';
    return { allowed, source };
  };

  const searchBots = SEARCH_BOTS.map((bot) => ({ bot, role: 'Search & Citation', ...evaluateBot(bot) }));
  const trainingBots = TRAINING_BOTS.map((bot) => ({ bot, role: 'Model Training', ...evaluateBot(bot) }));

  return {
    searchBots,
    trainingBots,
    hasSitemapDirective: /^sitemap:/im.test(text),
  };
}

export async function analyzeRobots(pageUrl) {
  const origin = new URL(pageUrl).origin;
  const targetPath = new URL(pageUrl).pathname || '/';
  const robotsUrl = `${origin}/robots.txt`;

  try {
    const res = await fetch(robotsUrl, {
      headers: {
        'User-Agent': 'RankStackAuditBot/1.0 (+https://rankstack.screamingpancakes.online)',
        Accept: 'text/plain,*/*',
      },
      signal: AbortSignal.timeout(3500),
    });

    if (!res.ok) {
      return {
        exists: false,
        status: res.status,
        url: robotsUrl,
        searchBots: SEARCH_BOTS.map((bot) => ({
          bot,
          role: 'Search & Citation',
          allowed: true,
          source: 'no robots.txt found',
        })),
        trainingBots: TRAINING_BOTS.map((bot) => ({
          bot,
          role: 'Model Training',
          allowed: true,
          source: 'no robots.txt found',
        })),
        hasSitemapDirective: false,
      };
    }

    const text = await res.text();
    const parsed = parseRobotsTxt(text, targetPath);
    return {
      exists: true,
      status: res.status,
      url: robotsUrl,
      rawSnippet: text.slice(0, 1200),
      ...parsed,
    };
  } catch (err) {
    return {
      exists: false,
      status: 0,
      error: err.message,
      url: robotsUrl,
      searchBots: SEARCH_BOTS.map((bot) => ({
        bot,
        role: 'Search & Citation',
        allowed: true,
        source: 'unreachable',
      })),
      trainingBots: TRAINING_BOTS.map((bot) => ({
        bot,
        role: 'Model Training',
        allowed: true,
        source: 'unreachable',
      })),
      hasSitemapDirective: false,
    };
  }
}

