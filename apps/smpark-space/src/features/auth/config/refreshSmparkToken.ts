import type { JWT } from 'next-auth/jwt';

// refresh 실패 표시. 세션에 이 값이 있으면 클라이언트가 로그아웃시킨다(SessionErrorWatcher)
export const REFRESH_TOKEN_ERROR = 'RefreshTokenError';

/**
 * smpark OAuth 서버에서 refresh 토큰으로 새 토큰을 받는다.
 *
 * 서버는 refresh 토큰을 회전한다: 성공하면 새 refresh 토큰을 주고, 쓴 토큰은 다시 쓸 수 없다.
 * 실패(만료, 폐기, 재사용 감지 등)하면 토큰에 error를 표시하고 기존 토큰 값은 지운다.
 * (예전에는 실패 응답을 확인하지 않아 accessToken이 undefined인 채로 "로그인된 척" 상태가 됐다)
 */
export const refreshSmparkToken = async (token: JWT): Promise<JWT> => {
  try {
    const credentials = Buffer.from(
      `${process.env.SPACE_SMPARK_CLIENT_ID}:${process.env.SPACE_SMPARK_CLIENT_SECRET}`,
    ).toString('base64');

    const response = await fetch(`${process.env.SMPARK_OAUTH_BASE_URI}/oauth/token`, {
      method: 'POST',
      headers: {
        Authorization: `Basic ${credentials}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        grant_type: 'refresh_token',
        refresh_token: token.refreshToken || '',
      }),
    });

    const tokens = await response.json();
    if (!response.ok || !tokens.access_token || !tokens.refresh_token) {
      throw new Error(tokens.message || `refresh 실패 (${response.status})`);
    }

    return {
      ...token,
      accessToken: tokens.access_token,
      refreshToken: tokens.refresh_token, // 회전: 새 refresh 토큰으로 바꿔 둔다
      expiresAt: tokens.expires_at,
      error: undefined,
    };
  } catch (error) {
    // 실패 원인은 서버(Vercel) 로그에 남긴다
    // eslint-disable-next-line no-console
    console.error('[auth] smpark 토큰 갱신 실패:', error);
    return {
      ...token,
      accessToken: undefined,
      refreshToken: undefined,
      error: REFRESH_TOKEN_ERROR,
    };
  }
};
