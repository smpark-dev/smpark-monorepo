import 'server-only';

import { getToken } from 'next-auth/jwt';

import { hasAccount } from '../hasAccount';

import { signAccountToken } from './accountToken';

import type { NextRequest } from 'next/server';
import type { JWT } from 'next-auth/jwt';

const TIMEOUT_MS = 8000;

const fail = (status: number, error: string) => Response.json({ error }, { status });

// access 토큰이 만료되는 것은 smpark 계정뿐이다. 구글·깃허브는 요청마다 새로 서명한다
const isExpired = ({ provider, expiresAt }: JWT) =>
  provider === 'smpark' && Boolean(expiresAt) && Date.now() >= Number(expiresAt);

// 리소스 서버에 내밀 증표
const credentialOf = async (token: JWT, withEmail: boolean) =>
  token.provider === 'smpark'
    ? token.accessToken
    : signAccountToken(token, withEmail ? { email: token.verifiedEmail } : {});

/**
 * 브라우저 → space 서버 → 리소스 서버. path는 리소스 서버의 주소(/study/…).
 * access 토큰을 브라우저에 주지 않으려고 space 서버가 쿠키의 토큰을 꺼내(구글·깃허브면 직접 서명해) 대신 부른다.
 * 다른 사이트가 사용자 몰래 부르는 것(CSRF)은 막혀 있다: 로그인 쿠키가 SameSite=Lax이고,
 * PUT은 브라우저가 먼저 허락을 묻는데(CORS) 허락하는 응답을 주지 않는다.
 * withEmail이면 구글·깃허브 로그인의 증명서에 확인된 이메일도 적는다.
 */
export const createStudyProxy =
  (path: string, { withEmail = false } = {}) =>
  async (req: NextRequest): Promise<Response> => {
    const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
    if (!token || token.error || !hasAccount(token.provider)) return fail(401, 'login_required');
    // 여기서 갱신하면 새 refresh 토큰을 쿠키에 담지 못해 다음 갱신이 실패한다. 브라우저가 세션을 다시 읽게 한다
    if (isExpired(token)) return fail(401, 'token_expired');

    const base = process.env.SMPARK_RESOURCE_BASE_URI;
    if (!base) return fail(503, 'not_configured');

    try {
      const credential = await credentialOf(token, withEmail);
      if (!credential) return fail(503, 'not_configured');
      const response = await fetch(`${base}${path}${req.nextUrl.search}`, {
        method: req.method,
        headers: {
          Authorization: `Bearer ${credential}`,
          ...(req.method === 'PUT' && { 'Content-Type': 'application/json' }),
        },
        body: req.method === 'PUT' ? await req.text() : undefined,
        cache: 'no-store',
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      // 리소스 서버에서 이 기능을 켜지 않았으면 주소가 없다
      if (response.status === 404) return fail(503, 'not_configured');
      // 방금 서명한 증명서를 거절했다면 두 서버의 열쇠가 짝이 아니다. 다시 로그인해도 풀리지 않는다
      if (response.status === 401 && token.provider !== 'smpark') {
        console.error(
          '[study] 리소스 서버가 space의 증명서를 거절함. 서명 키와 공개키가 짝인지 확인',
        );
        return fail(502, 'upstream_error');
      }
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
