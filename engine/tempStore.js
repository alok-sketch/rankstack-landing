import { mkdir, readFile, unlink, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

const TEMP_DIR = path.join(os.tmpdir(), 'rankstack-temp');
const TTL_MS = 24 * 60 * 60 * 1000; // 24 hours

function safeId(raw) {
  return String(raw || '').replace(/[^a-zA-Z0-9_-]/g, '');
}

async function ensureDir() {
  await mkdir(TEMP_DIR, { recursive: true });
}

async function writeRecord(filename, payload) {
  try {
    await ensureDir();
    await writeFile(
      path.join(TEMP_DIR, filename),
      JSON.stringify({ ...payload, savedAt: Date.now() }),
      'utf8'
    );
  } catch {
    // Non-fatal on restricted filesystems
  }
}

async function readRecord(filename) {
  try {
    const filePath = path.join(TEMP_DIR, filename);
    const raw = await readFile(filePath, 'utf8');
    const parsed = JSON.parse(raw);
    if (!parsed.savedAt || Date.now() - parsed.savedAt > TTL_MS) {
      await unlink(filePath).catch(() => {});
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export async function saveTempAudit(auditId, sealedAudit) {
  const clean = safeId(auditId);
  if (!clean || !sealedAudit) return;
  await writeRecord(`audit-${clean}.json`, { auditId: clean, sealedAudit });
}

export async function getTempAudit(auditId) {
  const clean = safeId(auditId);
  if (!clean) return null;
  return readRecord(`audit-${clean}.json`);
}

export async function saveTempOrder({ orderId, auditId, sealedAudit }) {
  const cleanOrder = safeId(orderId);
  if (!cleanOrder) return;
  let sealed = sealedAudit;
  if (!sealed && auditId) {
    const existing = await getTempAudit(auditId);
    sealed = existing?.sealedAudit || null;
  }
  await writeRecord(`order-${cleanOrder}.json`, {
    orderId: cleanOrder,
    auditId: safeId(auditId),
    sealedAudit: sealed,
  });
}

export async function getTempOrder(orderId) {
  const cleanOrder = safeId(orderId);
  if (!cleanOrder) return null;
  return readRecord(`order-${cleanOrder}.json`);
}

