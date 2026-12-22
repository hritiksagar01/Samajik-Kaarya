const TOKEN_KEY = 'gjf_admin_token';
const CONTENT_CACHE_KEY = 'gjf_site_content_cache';

export function getStoredToken() {
  try {
    return localStorage.getItem(TOKEN_KEY) || '';
  } catch {
    return '';
  }
}

export function setStoredToken(token) {
  try {
    if (token) {
      localStorage.setItem(TOKEN_KEY, token);
    } else {
      localStorage.removeItem(TOKEN_KEY);
    }
  } catch {
    // ignore storage errors
  }
}

export function getCachedContent() {
  try {
    const raw = localStorage.getItem(CONTENT_CACHE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function setCachedContent(content) {
  try {
    localStorage.setItem(CONTENT_CACHE_KEY, JSON.stringify(content));
  } catch {
    // ignore storage errors
  }
}

async function parseResponse(res) {
  let payload = null;
  const text = await res.text();
  try {
    payload = text ? JSON.parse(text) : null;
  } catch {
    payload = { error: text || 'Unexpected server response' };
  }
  if (!res.ok) {
    const err = new Error(payload?.error || `Request failed (${res.status})`);
    err.status = res.status;
    throw err;
  }
  return payload;
}

export async function fetchContent() {
  const res = await fetch('/api/content', { cache: 'no-store' });
  const data = await parseResponse(res);
  setCachedContent(data);
  return data;
}

export async function saveContent(content) {
  const token = getStoredToken();
  const res = await fetch('/api/content', {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(content),
  });
  const data = await parseResponse(res);
  if (data?.content) {
    setCachedContent(data.content);
  }
  return data;
}

export async function loginAdmin(email, password) {
  const res = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  return parseResponse(res);
}

export async function verifyAdminToken() {
  const token = getStoredToken();
  if (!token) throw new Error('No token found');
  const res = await fetch('/api/auth/verify', {
    headers: { Authorization: `Bearer ${token}` },
  });
  return parseResponse(res);
}

export async function uploadImage(file) {
  const token = getStoredToken();
  const formData = new FormData();
  formData.append('image', file);
  const res = await fetch('/api/upload', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
  });
  return parseResponse(res);
}

export async function submitInquiry(payload) {
  const res = await fetch('/api/inquiries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return parseResponse(res);
}

export async function fetchInquiries() {
  const token = getStoredToken();
  const res = await fetch('/api/inquiries', {
    headers: { Authorization: `Bearer ${token}` },
    cache: 'no-store',
  });
  return parseResponse(res);
}

export async function updateInquiryStatus(id, status) {
  const token = getStoredToken();
  const res = await fetch(`/api/inquiries/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ status }),
  });
  return parseResponse(res);
}

export async function deleteInquiry(id) {
  const token = getStoredToken();
  const res = await fetch(`/api/inquiries/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
  return parseResponse(res);
}
