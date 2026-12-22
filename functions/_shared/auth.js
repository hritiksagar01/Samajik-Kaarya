import { jsonResponse } from './http.js';

const encoder = new TextEncoder();
const decoder = new TextDecoder();

function base64UrlEncode(bytes) {
  let binary = '';
  const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  for (let i = 0; i < arr.length; i += 1) {
    binary += String.fromCharCode(arr[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlDecodeToBytes(str) {
  const padded = str.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((str.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function timingSafeEqualStr(a, b) {
  const aBytes = encoder.encode(String(a || ''));
  const bBytes = encoder.encode(String(b || ''));
  if (aBytes.length !== bBytes.length) return false;
  let diff = 0;
  for (let i = 0; i < aBytes.length; i += 1) {
    diff |= aBytes[i] ^ bBytes[i];
  }
  return diff === 0;
}

async function importHmacKey(secret) {
  return crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign', 'verify']
  );
}

export function getAuthConfig(env) {
  return {
    adminEmail: (env.ADMIN_EMAIL || 'admin@gaurishankarfoundation.org').trim(),
    adminPassword: env.ADMIN_PASSWORD || '',
    jwtSecret: env.JWT_SECRET || '',
  };
}

export function verifyCredentials(env, email, password) {
  const { adminEmail, adminPassword, jwtSecret } = getAuthConfig(env);
  if (!adminPassword || !jwtSecret) {
    return {
      ok: false,
      status: 503,
      error:
        'Admin credentials are not configured. Set ADMIN_EMAIL, ADMIN_PASSWORD, and JWT_SECRET in Cloudflare Pages → Settings → Environment variables.',
    };
  }
  const emailMatch = timingSafeEqualStr(
    String(email || '').trim().toLowerCase(),
    adminEmail.toLowerCase()
  );
  const passMatch = timingSafeEqualStr(String(password || ''), adminPassword);
  if (!emailMatch || !passMatch) {
    return { ok: false, status: 401, error: 'Invalid administrator credentials.' };
  }
  return { ok: true, email: adminEmail };
}

export async function signJwt(payload, secret, expiresInSeconds = 60 * 60 * 24 * 7) {
  const header = { alg: 'HS256', typ: 'JWT' };
  const now = Math.floor(Date.now() / 1000);
  const fullPayload = { ...payload, iat: now, exp: now + expiresInSeconds };

  const headerB64 = base64UrlEncode(encoder.encode(JSON.stringify(header)));
  const payloadB64 = base64UrlEncode(encoder.encode(JSON.stringify(fullPayload)));
  const signingInput = `${headerB64}.${payloadB64}`;

  const key = await importHmacKey(secret);
  const signature = await crypto.subtle.sign('HMAC', key, encoder.encode(signingInput));
  return `${signingInput}.${base64UrlEncode(signature)}`;
}

export async function verifyJwt(token, secret) {
  const parts = String(token || '').split('.');
  if (parts.length !== 3) {
    throw new Error('Malformed token');
  }
  const [headerB64, payloadB64, signatureB64] = parts;
  const signingInput = `${headerB64}.${payloadB64}`;

  const key = await importHmacKey(secret);
  const sigBytes = base64UrlDecodeToBytes(signatureB64);
  const valid = await crypto.subtle.verify('HMAC', key, sigBytes, encoder.encode(signingInput));
  if (!valid) {
    throw new Error('Invalid token signature');
  }

  const payload = JSON.parse(decoder.decode(base64UrlDecodeToBytes(payloadB64)));
  const now = Math.floor(Date.now() / 1000);
  if (payload.exp && payload.exp < now) {
    throw new Error('Token expired');
  }
  return payload;
}

export async function requireAuth(request, env) {
  const { jwtSecret } = getAuthConfig(env);
  if (!jwtSecret) {
    return {
      errorResponse: jsonResponse(
        {
          error:
            'JWT_SECRET is not configured in Cloudflare Pages environment variables.',
        },
        503
      ),
    };
  }
  const authHeader = request.headers.get('Authorization') || '';
  if (!authHeader.startsWith('Bearer ')) {
    return {
      errorResponse: jsonResponse({ error: 'Authentication required. Please sign in.' }, 401),
    };
  }
  const token = authHeader.slice(7).trim();
  if (!token) {
    return {
      errorResponse: jsonResponse({ error: 'Missing authentication token.' }, 401),
    };
  }
  try {
    const user = await verifyJwt(token, jwtSecret);
    return { user };
  } catch {
    return {
      errorResponse: jsonResponse(
        { error: 'Session expired or invalid token. Please sign in again.' },
        401
      ),
    };
  }
}
