import { jsonResponse, optionsResponse, readJsonBody } from '../../_shared/http.js';
import { getAuthConfig, signJwt, verifyCredentials } from '../../_shared/auth.js';

export function onRequestOptions() {
  return optionsResponse();
}

export async function onRequestPost({ request, env }) {
  const body = await readJsonBody(request);
  const email = body?.email;
  const password = body?.password;

  if (!email || !password) {
    return jsonResponse({ error: 'Email and password are required.' }, 400);
  }

  const check = verifyCredentials(env, email, password);
  if (!check.ok) {
    return jsonResponse({ error: check.error }, check.status);
  }

  const { jwtSecret } = getAuthConfig(env);
  const token = await signJwt(
    {
      email: check.email,
      role: 'admin',
      org: 'Gaurishankar Jankalyan Foundation',
    },
    jwtSecret
  );

  return jsonResponse({
    success: true,
    token,
    user: {
      email: check.email,
      role: 'admin',
    },
  });
}
