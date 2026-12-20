/**
 * 로그아웃할 때 smpark OAuth 서버에 refresh 토큰 폐기를 요청한다(RFC 7009, POST /oauth/revoke).
 * 폐기하면 그 로그인에서 이어진 refresh 토큰이 모두 무효가 되어, 누가 토큰을 복사해 뒀어도 더 쓸 수 없다.
 *
 * 실패해도 로그아웃은 그대로 진행한다(사용자가 로그아웃을 못 하게 막으면 안 된다). 원인은 서버 로그에 남긴다.
 * access 토큰은 서버가 폐기할 수 없는 토큰(JWT)이라 보내지 않는다. 짧은 유효 시간이 지나면 끝난다.
 */
export const revokeSmparkToken = async (refreshToken?: string): Promise<void> => {
  if (!refreshToken) {
    return;
  }
  try {
    const credentials = Buffer.from(
      `${process.env.SPACE_SMPARK_CLIENT_ID}:${process.env.SPACE_SMPARK_CLIENT_SECRET}`,
    ).toString('base64');

    const response = await fetch(`${process.env.SMPARK_OAUTH_BASE_URI}/oauth/revoke`, {
      method: 'POST',
      headers: {
        Authorization: `Basic ${credentials}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({ token: refreshToken, token_type_hint: 'refresh_token' }),
    });
    if (!response.ok) {
      throw new Error(`revoke 실패 (${response.status})`);
    }
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('[auth] smpark 토큰 폐기 실패:', error);
  }
};
