import { jsonResponse, optionsResponse } from '../_shared/http.js';
import { hasKv } from '../_shared/store.js';

export function onRequestOptions() {
  return optionsResponse();
}

export function onRequestGet({ env }) {
  return jsonResponse({
    status: 'ok',
    runtime: 'cloudflare-pages-functions',
    organization: 'Gaurishankar Jankalyan Foundation',
    kvConfigured: hasKv(env),
    authConfigured: Boolean(env.ADMIN_PASSWORD && env.JWT_SECRET),
    timestamp: new Date().toISOString(),
  });
}
