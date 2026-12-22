import { jsonResponse, optionsResponse } from '../../_shared/http.js';
import { requireAuth } from '../../_shared/auth.js';

export function onRequestOptions() {
  return optionsResponse();
}

export async function onRequestGet({ request, env }) {
  const { user, errorResponse } = await requireAuth(request, env);
  if (errorResponse) return errorResponse;

  return jsonResponse({
    valid: true,
    user: {
      email: user.email,
      role: user.role,
    },
  });
}
