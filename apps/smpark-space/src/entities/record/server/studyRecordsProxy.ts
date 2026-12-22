import { getToken } from 'next-auth/jwt';

import type { NextRequest } from 'next/server';

const TIMEOUT_MS = 8000;

const fail = (status: number, error: string) => Response.json({ error }, { status });

/**
 * 브라우저 → space 서버 → 리소스 서버.
 * access 토큰을 브라우저에 주지 않으려고 space 서버가 쿠키의 토큰을 꺼내 대신 부른다.
 * 다른 사이트가 사용자 몰래 부르는 것(CSRF)은 막혀 있다: 로그인 쿠키가 SameSite=Lax이고,
 * PUT은 브라우저가 먼저 허락을 묻는데(CORS) 허락하는 응답을 주지 않는다.
 */
export const proxyStudyRecords = async (req: NextRequest): Promise<Response> => {
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  if (token?.provider !== 'smpark' || token.error || !token.accessToken) {
    return fail(401, 'login_required');
  }
  // 여기서 갱신하면 새 refresh 토큰을 쿠키에 담지 못해 다음 갱신이 실패한다. 브라우저가 세션을 다시 읽게 한다
  if (token.expiresAt && Date.now() >= Number(token.expiresAt)) return fail(401, 'token_expired');

  const base = process.env.SMPARK_RESOURCE_BASE_URI;
  if (!base) return fail(503, 'not_configured');

  try {
    const response = await fetch(`${base}/study/records${req.nextUrl.search}`, {
      method: req.method,
      headers: {
        Authorization: `Bearer ${token.accessToken}`,
        ...(req.method === 'PUT' && { 'Content-Type': 'application/json' }),
      },
      body: req.method === 'PUT' ? await req.text() : undefined,
      cache: 'no-store',
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    // 리소스 서버에서 이 기능을 켜지 않았으면 주소가 없다
    if (response.status === 404) return fail(503, 'not_configured');
    if (response.status >= 500) return fail(502, 'upstream_error');
    if (response.status === 204) return new Response(null, { status: 204 });
    return new Response(await response.text(), {
      status: response.status,
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'private, no-store' },
    });
  } catch (error) {
    console.error('[study] 리소스 서버를 부르지 못함:', error);
    return fail(502, 'upstream_error');
  }
};
