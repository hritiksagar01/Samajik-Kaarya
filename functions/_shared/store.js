import { DEFAULT_CONTENT } from '../../src/data/defaultContent.js';

export const CONTENT_KEY = 'site:content';
export const INQUIRIES_KEY = 'site:inquiries';
export const UPLOAD_PREFIX = 'upload:';

export const DEFAULT_INQUIRIES = [
  {
    id: 'inq-seed-1',
    name: 'Anjali Verma',
    phone: '+91 98110 44210',
    email: 'anjali.verma@example.org',
    category: 'Volunteer / Join Foundation',
    message:
      'Namaste, I am a teacher based in Bhadohi and would love to volunteer on weekends for the child education and nutrition awareness drive.',
    status: 'New',
    date: '20 Dec 2026, 11:30 AM',
  },
  {
    id: 'inq-seed-2',
    name: 'Prakash Narayan',
    phone: '+91 94500 88219',
    email: 'prakash.n@example.org',
    category: 'Community Welfare & Outreach',
    message:
      'Requesting information on organizing a health and hygiene awareness camp for senior citizens in our gram panchayat near Aurai.',
    status: 'In Review',
    date: '18 Dec 2026, 04:15 PM',
  },
];

export function hasKv(env) {
  return Boolean(env && env.GJF_DATA && typeof env.GJF_DATA.get === 'function');
}

export async function getSiteContent(env) {
  if (!hasKv(env)) {
    return DEFAULT_CONTENT;
  }
  const stored = await env.GJF_DATA.get(CONTENT_KEY, { type: 'json' });
  if (!stored) {
    return DEFAULT_CONTENT;
  }
  return stored;
}

export async function putSiteContent(env, content) {
  if (!hasKv(env)) {
    throw new Error(
      'Cloudflare KV binding "GJF_DATA" is not configured. Bind a KV namespace as GJF_DATA in Pages → Settings → Functions.'
    );
  }
  await env.GJF_DATA.put(CONTENT_KEY, JSON.stringify(content));
}

export async function getInquiriesList(env) {
  if (!hasKv(env)) {
    return DEFAULT_INQUIRIES;
  }
  const stored = await env.GJF_DATA.get(INQUIRIES_KEY, { type: 'json' });
  if (!stored) {
    await env.GJF_DATA.put(INQUIRIES_KEY, JSON.stringify(DEFAULT_INQUIRIES));
    return DEFAULT_INQUIRIES;
  }
  return Array.isArray(stored) ? stored : [];
}

export async function putInquiriesList(env, list) {
  if (!hasKv(env)) {
    throw new Error(
      'Cloudflare KV binding "GJF_DATA" is not configured. Bind a KV namespace as GJF_DATA in Pages → Settings → Functions.'
    );
  }
  await env.GJF_DATA.put(INQUIRIES_KEY, JSON.stringify(list));
}
