import dns from 'node:dns/promises';
import net from 'node:net';

const BLOCKED_HOSTS = new Set(['localhost', 'localhost.localdomain', '0.0.0.0']);

function isPrivateIpv4(ip) {
  const parts = ip.split('.').map(Number);
  if (parts.length !== 4 || parts.some(Number.isNaN)) return false;
  const [a, b] = parts;
  if (a === 10) return true;
  if (a === 127) return true;
  if (a === 0) return true;
  if (a === 169 && b === 254) return true;
  if (a === 172 && b >= 16 && b <= 31) return true;
  if (a === 192 && b === 168) return true;
  if (a === 100 && b >= 64 && b <= 127) return true;
  return false;
}

function isPrivateIp(ip) {
  if (net.isIPv4(ip)) return isPrivateIpv4(ip);
  if (net.isIPv6(ip)) {
    const norm = ip.toLowerCase();
    return norm === '::1' || norm === '::' || norm.startsWith('fc') || norm.startsWith('fd') || norm.startsWith('fe80');
  }
  return true;
}

export async function validatePublicUrl(rawInput) {
  const trimmed = String(rawInput || '').trim();
  if (!trimmed) {
    throw new Error('URL is required');
  }
  if (/\s/.test(trimmed)) {
    throw new Error('URL cannot contain spaces');
  }

  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  let parsed;
  try {
    parsed = new URL(withProtocol);
  } catch {
    throw new Error(`Invalid URL: ${trimmed}`);
  }

  if (!['http:', 'https:'].includes(parsed.protocol)) {
    throw new Error('Only http:// and https:// URLs are supported');
  }

  const hostname = parsed.hostname.toLowerCase();
  if (!hostname || !hostname.includes('.') || BLOCKED_HOSTS.has(hostname)) {
    throw new Error(`Invalid public domain: ${hostname}`);
  }

  if (net.isIP(hostname) && isPrivateIp(hostname)) {
    throw new Error('Private or local IP addresses cannot be audited');
  }

  try {
    const lookup = await dns.lookup(hostname, { all: true });
    for (const entry of lookup) {
      if (isPrivateIp(entry.address)) {
        throw new Error(`Blocked private network address for ${hostname}`);
      }
    }
  } catch (err) {
    if (err.message.startsWith('Blocked') || err.message.startsWith('Private')) {
      throw err;
    }
    throw new Error(`Could not resolve DNS for ${hostname}`);
  }

  return parsed.href;
}

