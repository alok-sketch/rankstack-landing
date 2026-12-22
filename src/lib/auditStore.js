const STORAGE_KEY = 'rankstack_audits_v1';
const PENDING_KEY = 'rankstack_pending_payment_v1';
const DB_NAME = 'rankstack_db';
const DB_VERSION = 1;
const AUDITS_STORE = 'audits';
const META_STORE = 'meta';
const MAX_STORED = 25;

function sanitizeForStorage(audit) {
  if (!audit) return audit;
  if (audit.locked === false && audit.sealedAudit) {
    const { sealedAudit, ...clean } = audit;
    return clean;
  }
  return audit;
}

function openDb() {
  if (typeof window === 'undefined' || !window.indexedDB) {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    try {
      const req = window.indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(AUDITS_STORE)) {
          db.createObjectStore(AUDITS_STORE, { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains(META_STORE)) {
          db.createObjectStore(META_STORE, { keyPath: 'key' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function idbPutAudit(audit) {
  const db = await openDb();
  if (!db) return;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(AUDITS_STORE, 'readwrite');
      tx.objectStore(AUDITS_STORE).put(audit);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

async function idbDeleteAudit(id) {
  const db = await openDb();
  if (!db) return;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(AUDITS_STORE, 'readwrite');
      tx.objectStore(AUDITS_STORE).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

async function idbGetAllAudits() {
  const db = await openDb();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(AUDITS_STORE, 'readonly');
      const req = tx.objectStore(AUDITS_STORE).getAll();
      req.onsuccess = () => {
        const list = Array.isArray(req.result) ? req.result : [];
        list.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
        resolve(list.slice(0, MAX_STORED));
      };
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function idbSetMeta(key, value) {
  const db = await openDb();
  if (!db) return;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(META_STORE, 'readwrite');
      if (value === null) {
        tx.objectStore(META_STORE).delete(key);
      } else {
        tx.objectStore(META_STORE).put({ key, value });
      }
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

async function idbGetMeta(key) {
  const db = await openDb();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(META_STORE, 'readonly');
      const req = tx.objectStore(META_STORE).get(key);
      req.onsuccess = () => resolve(req.result?.value || null);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

function writeLocalStorageSafely(items) {
  if (typeof window === 'undefined' || typeof window.localStorage === 'undefined') return;
  for (let limit = items.length; limit >= 1; limit -= 1) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items.slice(0, limit)));
      return;
    } catch {
      // Trim oldest items if localStorage quota is tight; IndexedDB keeps the full list
    }
  }
}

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

export async function loadStoredAuditsAsync() {
  const local = loadStoredAudits();
  const idb = await idbGetAllAudits();
  if (!idb || idb.length === 0) return local;

  // Merge by id, preferring unlocked reports
  const map = new Map();
  for (const item of [...local, ...idb]) {
    if (!item?.id) continue;
    const prev = map.get(item.id);
    if (!prev || (prev.locked && !item.locked)) {
      map.set(item.id, item);
    }
  }
  const merged = [...map.values()]
    .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
    .slice(0, MAX_STORED);
  writeLocalStorageSafely(merged);
  return merged;
}

export function saveStoredAudit(audit) {
  const clean = sanitizeForStorage(audit);
  const existing = loadStoredAudits().filter((item) => item.id !== clean.id);
  const next = [clean, ...existing].slice(0, MAX_STORED);
  writeLocalStorageSafely(next);
  idbPutAudit(clean);
  return next;
}

export function deleteStoredAudit(id) {
  const next = loadStoredAudits().filter((item) => item.id !== id);
  writeLocalStorageSafely(next);
  idbDeleteAudit(id);
  return next;
}

export function savePendingPayment(pending) {
  const payload = { ...pending, savedAt: Date.now() };
  if (typeof window !== 'undefined' && typeof window.localStorage !== 'undefined') {
    try {
      window.localStorage.setItem(PENDING_KEY, JSON.stringify(payload));
    } catch {
      // fallback to IndexedDB
    }
  }
  idbSetMeta(PENDING_KEY, payload);
}

export function loadPendingPayment() {
  if (typeof window === 'undefined' || typeof window.localStorage === 'undefined') {
    return null;
  }
  try {
    const raw = window.localStorage.getItem(PENDING_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export async function loadPendingPaymentAsync() {
  return (await idbGetMeta(PENDING_KEY)) || loadPendingPayment();
}

export function clearPendingPayment() {
  if (typeof window !== 'undefined' && typeof window.localStorage !== 'undefined') {
    try {
      window.localStorage.removeItem(PENDING_KEY);
    } catch {
      // ignore
    }
  }
  idbSetMeta(PENDING_KEY, null);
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
