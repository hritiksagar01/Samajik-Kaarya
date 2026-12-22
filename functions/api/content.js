import { jsonResponse, optionsResponse, readJsonBody } from '../_shared/http.js';
import { requireAuth } from '../_shared/auth.js';
import { getSiteContent, hasKv, putSiteContent } from '../_shared/store.js';

export function onRequestOptions() {
  return optionsResponse();
}

export async function onRequestGet({ env }) {
  try {
    const content = await getSiteContent(env);
    return jsonResponse(content);
  } catch (err) {
    return jsonResponse({ error: err.message || 'Failed to load site content.' }, 500);
  }
}

export async function onRequestPut({ request, env }) {
  const { errorResponse } = await requireAuth(request, env);
  if (errorResponse) return errorResponse;

  if (!hasKv(env)) {
    return jsonResponse(
      {
        error:
          'Cloudflare KV binding "GJF_DATA" is not configured yet. Create a KV namespace and bind it as GJF_DATA in Cloudflare Pages → Settings → Functions.',
      },
      503
    );
  }

  const updated = await readJsonBody(request);
  if (!updated || typeof updated !== 'object' || Array.isArray(updated)) {
    return jsonResponse({ error: 'Invalid content payload.' }, 400);
  }

  try {
    await putSiteContent(env, updated);
    return jsonResponse({
      success: true,
      message: 'Website content saved to Cloudflare KV.',
      content: updated,
    });
  } catch (err) {
    return jsonResponse({ error: err.message || 'Failed to persist site content.' }, 500);
  }
}
