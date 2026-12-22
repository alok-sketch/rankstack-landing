function splitCsvLine(line, delimiter) {
  const cells = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === delimiter && !inQuotes) {
      cells.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  cells.push(current.trim());
  return cells;
}

function parseNumber(raw) {
  if (typeof raw === 'number') return Number.isFinite(raw) ? raw : 0;
  const cleaned = String(raw || '')
    .replace(/,/g, '')
    .replace(/%/g, '')
    .trim();
  const num = Number.parseFloat(cleaned);
  return Number.isFinite(num) ? num : 0;
}

export function parseGscInput(rawInput) {
  if (!rawInput) return [];

  if (Array.isArray(rawInput)) {
    return rawInput
      .map((row) => ({
        query: String(row.query || row.topQueries || row['Top queries'] || '').trim(),
        clicks: parseNumber(row.clicks ?? row.Clicks),
        impressions: parseNumber(row.impressions ?? row.Impressions),
        ctr: parseNumber(row.ctr ?? row.CTR),
        position: parseNumber(row.position ?? row.Position),
      }))
      .filter((r) => r.query && r.impressions > 0);
  }

  const text = String(rawInput).trim();
  if (!text) return [];

  if (text.startsWith('[') || text.startsWith('{')) {
    try {
      const parsed = JSON.parse(text);
      const list = Array.isArray(parsed) ? parsed : parsed.rows || parsed.queries || [];
      return parseGscInput(list);
    } catch {
      // fall through to delimited text parsing
    }
  }

  const lines = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length < 2) return [];

  const delimiter = lines[0].includes('\t') ? '\t' : ',';
  const headers = splitCsvLine(lines[0], delimiter).map((h) => h.toLowerCase());

  const findCol = (candidates) =>
    headers.findIndex((h) => candidates.some((c) => h === c || h.includes(c)));

  const qIdx = findCol(['top queries', 'query', 'keyword', 'page']);
  const clicksIdx = findCol(['clicks']);
  const impIdx = findCol(['impressions']);
  const ctrIdx = findCol(['ctr']);
  const posIdx = findCol(['position', 'pos']);

  if (qIdx === -1 || impIdx === -1 || posIdx === -1) {
    throw new Error(
      'GSC data must include Query/Top queries, Impressions, and Position columns (CSV, TSV, or JSON).'
    );
  }

  const rows = [];
  for (let i = 1; i < lines.length; i += 1) {
    const cols = splitCsvLine(lines[i], delimiter);
    const query = (cols[qIdx] || '').trim();
    const impressions = parseNumber(cols[impIdx]);
    const position = parseNumber(cols[posIdx]);
    const clicks = clicksIdx !== -1 ? parseNumber(cols[clicksIdx]) : 0;
    const ctr =
      ctrIdx !== -1
        ? parseNumber(cols[ctrIdx])
        : impressions > 0
          ? Number(((clicks / impressions) * 100).toFixed(2))
          : 0;

    if (query && impressions > 0 && position > 0) {
      rows.push({ query, clicks, impressions, ctr, position });
    }
  }

  return rows;
}

export function analyzeGscData(rawInput, yourPage) {
  const rows = parseGscInput(rawInput);
  if (rows.length === 0) return null;

  const titleLower = (yourPage.metadata.title || '').toLowerCase();
  const h1Lower = (yourPage.structure.h1Text || '').toLowerCase();
  const headingsLower = (yourPage.structure.headings || [])
    .map((h) => h.text.toLowerCase())
    .join(' | ');
  const bodyLower = yourPage._bodyTextLower || '';

  const evaluateCoverage = (query) => {
    const q = query.toLowerCase();
    const tokens = q.split(/\s+/).filter((t) => t.length >= 3);
    const hasPhraseOrAllTokens = (haystack) => {
      if (!haystack) return false;
      if (haystack.includes(q)) return true;
      return tokens.length > 0 && tokens.every((tok) => haystack.includes(tok));
    };

    const inTitle = hasPhraseOrAllTokens(titleLower);
    const inH1 = hasPhraseOrAllTokens(h1Lower);
    const inHeadings = hasPhraseOrAllTokens(headingsLower);
    const inBody = hasPhraseOrAllTokens(bodyLower);

    const missingFrom = [];
    if (!inTitle) missingFrom.push('Title');
    if (!inH1) missingFrom.push('H1');
    if (!inHeadings) missingFrom.push('H2/H3');
    if (!inBody) missingFrom.push('Body copy');

    return { inTitle, inH1, inHeadings, inBody, missingFrom };
  };

  const strikingDistance = rows
    .filter((r) => r.position >= 5 && r.position <= 20)
    .sort((a, b) => b.impressions - a.impressions)
    .slice(0, 20)
    .map((r) => {
      const coverage = evaluateCoverage(r.query);
      return {
        ...r,
        ...coverage,
        opportunityScore: Math.round(r.impressions * (21 - r.position)),
      };
    });

  const lowCtrTop10 = rows
    .filter((r) => r.position >= 1 && r.position <= 10 && r.ctr < 2.5 && r.impressions >= 50)
    .sort((a, b) => b.impressions - a.impressions)
    .slice(0, 10)
    .map((r) => ({ ...r, ...evaluateCoverage(r.query) }));

  const totalImpressions = rows.reduce((sum, r) => sum + r.impressions, 0);
  const totalClicks = rows.reduce((sum, r) => sum + r.clicks, 0);

  return {
    totalQueries: rows.length,
    totalImpressions,
    totalClicks,
    strikingDistanceCount: strikingDistance.length,
    strikingDistance,
    lowCtrTop10,
  };
}

