import { refreshSmparkToken } from './refreshSmparkToken';
import { REFRESH_TOKEN_ERROR } from './refreshTokenError';

import type { JWT } from 'next-auth/jwt';

// 서버 응답을 가짜로 만든다
const mockFetch = (status: number, body: unknown) => {
  global.fetch = jest.fn().mockResolvedValue({
    ok: status >= 200 && status < 300,
    status,
    json: async () => body,
  }) as unknown as typeof fetch;
};

describe('refreshSmparkToken', () => {
  const oldToken: JWT = {
    provider: 'smpark',
    accessToken: 'old-access',
    refreshToken: 'old-refresh',
    expiresAt: 1,
  };

  beforeEach(() => {
    jest.spyOn(console, 'error').mockImplementation(() => undefined);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('성공하면 access·refresh 토큰을 새 값으로 바꾼다(회전)', async () => {
    mockFetch(200, { access_token: 'new-access', refresh_token: 'new-refresh', expires_at: 999 });

    const result = await refreshSmparkToken(oldToken);

    expect(result).toMatchObject({
      accessToken: 'new-access',
      refreshToken: 'new-refresh',
      expiresAt: 999,
    });
    expect(result.error).toBeUndefined();
  });

  it('보낼 때 지금 가진 refresh 토큰을 쓴다', async () => {
    mockFetch(200, { access_token: 'a', refresh_token: 'r', expires_at: 1 });

    await refreshSmparkToken(oldToken);

    const [, init] = (global.fetch as jest.Mock).mock.calls[0];
    expect(JSON.parse(init.body)).toEqual({
      grant_type: 'refresh_token',
      refresh_token: 'old-refresh',
    });
  });

  it('서버가 거절하면(폐기·재사용 감지 등) 에러를 표시하고 토큰을 지운다', async () => {
    mockFetch(400, { message: '이미 사용된 토큰입니다. 다시 로그인해 주세요.' });

    const result = await refreshSmparkToken(oldToken);

    expect(result.error).toBe(REFRESH_TOKEN_ERROR);
    expect(result.accessToken).toBeUndefined();
    expect(result.refreshToken).toBeUndefined();
  });

  it('네트워크 오류여도 에러를 표시한다', async () => {
    global.fetch = jest.fn().mockRejectedValue(new Error('network')) as unknown as typeof fetch;

    const result = await refreshSmparkToken(oldToken);

    expect(result.error).toBe(REFRESH_TOKEN_ERROR);
  });
});
