import { jsonResponse, optionsResponse, readJsonBody } from '../../_shared/http.js';
import { requireAuth } from '../../_shared/auth.js';
import { getInquiriesList, hasKv, putInquiriesList } from '../../_shared/store.js';

const ALLOWED_STATUSES = ['New', 'In Review', 'Resolved'];

export function onRequestOptions() {
  return optionsResponse();
}

export async function onRequestPatch({ request, env, params }) {
  const { errorResponse } = await requireAuth(request, env);
  if (errorResponse) return errorResponse;

  if (!hasKv(env)) {
    return jsonResponse({ error: 'Cloudflare KV binding "GJF_DATA" is not configured.' }, 503);
  }

  const id = params?.id;
  const body = await readJsonBody(request);
  const status = body?.status;

  if (!ALLOWED_STATUSES.includes(status)) {
    return jsonResponse(
      { error: `Invalid status. Allowed values: ${ALLOWED_STATUSES.join(', ')}` },
      400
    );
  }

  try {
    const list = await getInquiriesList(env);
    const idx = list.findIndex((item) => item.id === id);
    if (idx === -1) {
      return jsonResponse({ error: 'Inquiry record not found.' }, 404);
    }
    list[idx] = { ...list[idx], status };
    await putInquiriesList(env, list);
    return jsonResponse({ success: true, inquiry: list[idx] });
  } catch (err) {
    return jsonResponse({ error: err.message || 'Could not update inquiry status.' }, 500);
  }
}

export async function onRequestDelete({ request, env, params }) {
  const { errorResponse } = await requireAuth(request, env);
  if (errorResponse) return errorResponse;

  if (!hasKv(env)) {
    return jsonResponse({ error: 'Cloudflare KV binding "GJF_DATA" is not configured.' }, 503);
  }

  const id = params?.id;
  try {
    const list = await getInquiriesList(env);
    const filtered = list.filter((item) => item.id !== id);
    if (filtered.length === list.length) {
      return jsonResponse({ error: 'Inquiry record not found.' }, 404);
    }
    await putInquiriesList(env, filtered);
    return jsonResponse({ success: true });
  } catch (err) {
    return jsonResponse({ error: err.message || 'Could not delete inquiry.' }, 500);
  }
}
