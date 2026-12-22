const STORAGE_KEY = 'rankstack_audits_v1';
const MAX_STORED = 20;

export function loadStoredAudits() {
  if (typeof window === 'undefined' || typeof window.localStorage === 'undefined') {
    return [];
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveStoredAudit(audit) {
  const existing = loadStoredAudits().filter((item) => item.id !== audit.id);
  const next = [audit, ...existing].slice(0, MAX_STORED);
  if (typeof window !== 'undefined' && typeof window.localStorage !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage quota errors
    }
  }
  return next;
}

export function deleteStoredAudit(id) {
  const next = loadStoredAudits().filter((item) => item.id !== id);
  if (typeof window !== 'undefined' && typeof window.localStorage !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage quota errors
    }
  }
  return next;
}

export function toAuditSummaryList(audits) {
  return audits.map((item) => ({
    id: item.id,
    createdAt: item.createdAt,
    yourUrl: item.yourPage?.finalUrl || '',
    yourHost: item.yourPage?.hostname || '',
    competitorHosts: (item.competitors || []).map((c) => c.hostname),
    parityScore: item.scores?.overallParity ?? 0,
    gapCount: item.summary?.gapsCount ?? 0,
    passedCount: item.summary?.passedCount ?? 0,
    locked: Boolean(item.locked),
  }));
}
