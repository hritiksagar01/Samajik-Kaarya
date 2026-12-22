import * as health from './functions/api/health.js';
import * as content from './functions/api/content.js';
import * as authLogin from './functions/api/auth/login.js';
import * as authVerify from './functions/api/auth/verify.js';
import * as upload from './functions/api/upload.js';
import * as inquiries from './functions/api/inquiries/index.js';
import * as inquiryById from './functions/api/inquiries/[id].js';
import * as serveUpload from './functions/uploads/[filename].js';
import { jsonResponse, optionsResponse } from './functions/_shared/http.js';

function dispatch(mod, method, context) {
  if (method === 'OPTIONS' && typeof mod.onRequestOptions === 'function') {
    return mod.onRequestOptions(context);
  }
  const handlerName = `onRequest${method.charAt(0).toUpperCase()}${method.slice(1).toLowerCase()}`;
  const handler = mod[handlerName];
  if (typeof handler === 'function') {
    return handler(context);
  }
  return jsonResponse({ error: `Method ${method} not allowed.` }, 405);
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const { pathname } = url;
    const method = request.method.toUpperCase();

    if (pathname.startsWith('/api/')) {
      if (method === 'OPTIONS') {
        return optionsResponse();
      }

      const context = { request, env, ctx, params: {} };

      if (pathname === '/api/health') return dispatch(health, method, context);
      if (pathname === '/api/content') return dispatch(content, method, context);
      if (pathname === '/api/auth/login') return dispatch(authLogin, method, context);
      if (pathname === '/api/auth/verify') return dispatch(authVerify, method, context);
      if (pathname === '/api/upload') return dispatch(upload, method, context);
      if (pathname === '/api/inquiries' || pathname === '/api/inquiries/') {
        return dispatch(inquiries, method, context);
      }

      const inquiryMatch = pathname.match(/^\/api\/inquiries\/([^/]+)$/);
      if (inquiryMatch) {
        context.params = { id: decodeURIComponent(inquiryMatch[1]) };
        return dispatch(inquiryById, method, context);
      }

      return jsonResponse({ error: 'API endpoint not found.' }, 404);
    }

    if (pathname.startsWith('/uploads/')) {
      const filename = decodeURIComponent(pathname.slice('/uploads/'.length));
      if (!filename || filename.includes('..')) {
        return new Response('Not found', { status: 404 });
      }
      return dispatch(serveUpload, method, { request, env, ctx, params: { filename } });
    }

    if (env.ASSETS && typeof env.ASSETS.fetch === 'function') {
      return env.ASSETS.fetch(request);
    }

    return new Response('Not found', { status: 404 });
  },
};
