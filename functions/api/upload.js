import { jsonResponse, optionsResponse } from '../_shared/http.js';
import { requireAuth } from '../_shared/auth.js';
import { hasKv, UPLOAD_PREFIX } from '../_shared/store.js';

const MAX_UPLOAD_BYTES = 25 * 1024 * 1024; // 25MB (Cloudflare KV value limit)
const ALLOWED_EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif', '.svg']);

function getSafeFilename(originalName = 'asset.jpg') {
  const dotIdx = originalName.lastIndexOf('.');
  const rawExt = dotIdx >= 0 ? originalName.slice(dotIdx).toLowerCase() : '.jpg';
  const safeExt = ALLOWED_EXTS.has(rawExt) ? rawExt : '.jpg';
  const rawBase = dotIdx >= 0 ? originalName.slice(0, dotIdx) : originalName;
  const cleanBase = rawBase
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 32);
  return `${Date.now()}-${cleanBase || 'asset'}${safeExt}`;
}

export function onRequestOptions() {
  return optionsResponse();
}

export async function onRequestPost({ request, env }) {
  const { errorResponse } = await requireAuth(request, env);
  if (errorResponse) return errorResponse;

  if (!hasKv(env)) {
    return jsonResponse(
      {
        error:
          'Cloudflare KV binding "GJF_DATA" is not configured. Bind a KV namespace as GJF_DATA to enable image uploads.',
      },
      503
    );
  }

  let formData;
  try {
    formData = await request.formData();
  } catch {
    return jsonResponse({ error: 'Invalid multipart form data.' }, 400);
  }

  const file = formData.get('image');
  if (!file || typeof file === 'string') {
    return jsonResponse({ error: 'No image file provided. Use field name "image".' }, 400);
  }

  if (!file.type || !file.type.startsWith('image/')) {
    return jsonResponse(
      { error: 'Only image files (JPG, PNG, WebP, GIF, SVG) are permitted.' },
      400
    );
  }

  if (file.size > MAX_UPLOAD_BYTES) {
    return jsonResponse({ error: 'File exceeds the 25MB maximum upload limit.' }, 400);
  }

  const filename = getSafeFilename(file.name);
  const bytes = await file.arrayBuffer();

  try {
    await env.GJF_DATA.put(`${UPLOAD_PREFIX}${filename}`, bytes, {
      metadata: {
        contentType: file.type,
        originalName: file.name || filename,
        size: file.size,
      },
    });

    return jsonResponse({
      success: true,
      url: `/uploads/${filename}`,
      filename,
      size: file.size,
    });
  } catch (err) {
    return jsonResponse({ error: err.message || 'Image upload failed.' }, 500);
  }
}
