import {
  formatInquiryDate,
  jsonResponse,
  optionsResponse,
  readJsonBody,
} from '../../_shared/http.js';
import { requireAuth } from '../../_shared/auth.js';
import { getInquiriesList, hasKv, putInquiriesList } from '../../_shared/store.js';

export function onRequestOptions() {
  return optionsResponse();
}

export async function onRequestGet({ request, env }) {
  const { errorResponse } = await requireAuth(request, env);
  if (errorResponse) return errorResponse;

  try {
    const list = await getInquiriesList(env);
    return jsonResponse(list);
  } catch (err) {
    return jsonResponse({ error: err.message || 'Failed to load inquiries.' }, 500);
  }
}

export async function onRequestPost({ request, env }) {
  if (!hasKv(env)) {
    return jsonResponse(
      {
        error:
          'Grievance inbox storage (Cloudflare KV binding "GJF_DATA") is not configured yet. Please contact the Foundation directly by email or phone.',
      },
      503
    );
  }

  const body = await readJsonBody(request);
  const name = body?.name;
  const phone = body?.phone;
  const email = body?.email;
  const category = body?.category;
  const message = body?.message;

  if (!name || !String(name).trim()) {
    return jsonResponse({ error: 'Full Name is required.' }, 400);
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim())) {
    return jsonResponse({ error: 'A valid Email Address is required.' }, 400);
  }
  if (!message || String(message).trim().length < 5) {
    return jsonResponse(
      { error: 'Please enter a brief message describing your inquiry or grievance.' },
      400
    );
  }

  const newInquiry = {
    id: `inq-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    name: String(name).trim().slice(0, 120),
    phone: String(phone || '').trim().slice(0, 40),
    email: String(email).trim().slice(0, 120),
    category: String(category || 'General Query / Partnership').trim().slice(0, 100),
    message: String(message).trim().slice(0, 3000),
    status: 'New',
    date: formatInquiryDate(new Date()),
  };

  try {
    const list = await getInquiriesList(env);
    list.unshift(newInquiry);
    await putInquiriesList(env, list);

    return jsonResponse(
      {
        success: true,
        message: 'Your submission has been logged with the Foundation desk.',
        inquiry: newInquiry,
      },
      201
    );
  } catch (err) {
    return jsonResponse(
      { error: err.message || 'Could not save inquiry right now. Please try again.' },
      500
    );
  }
}
