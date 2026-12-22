import { hasKv, UPLOAD_PREFIX } from '../_shared/store.js';

export async function onRequestGet({ env, params }) {
  const filename = params?.filename;
  if (!filename) {
    return new Response('Not found', { status: 404 });
  }

  if (!hasKv(env)) {
    return new Response('Storage not configured', { status: 404 });
  }

  const { value, metadata } = await env.GJF_DATA.getWithMetadata(
    `${UPLOAD_PREFIX}${filename}`,
    { type: 'arrayBuffer' }
  );

  if (!value) {
    return new Response('Image not found', { status: 404 });
  }

  return new Response(value, {
    status: 200,
    headers: {
      'Content-Type': metadata?.contentType || 'application/octet-stream',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
}
