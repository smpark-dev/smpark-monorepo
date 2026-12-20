import { revokeSmparkToken } from './revokeSmparkToken';

describe('revokeSmparkToken', () => {
  beforeEach(() => {
    jest.spyOn(console, 'error').mockImplementation(() => undefined);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('refresh 토큰을 폼 형식으로 /oauth/revoke에 보낸다', async () => {
    global.fetch = jest
      .fn()
      .mockResolvedValue({ ok: true, status: 200 }) as unknown as typeof fetch;

    await revokeSmparkToken('rt-123');

    const [url, init] = (global.fetch as jest.Mock).mock.calls[0];
    expect(url).toMatch(/\/oauth\/revoke$/);
    expect(init.method).toBe('POST');
    expect(init.headers.Authorization).toMatch(/^Basic /);
    expect(new URLSearchParams(init.body).get('token')).toBe('rt-123');
    expect(new URLSearchParams(init.body).get('token_type_hint')).toBe('refresh_token');
  });

  it('refresh 토큰이 없으면 요청하지 않는다', async () => {
    global.fetch = jest.fn() as unknown as typeof fetch;

    await revokeSmparkToken(undefined);

    expect(global.fetch).not.toHaveBeenCalled();
  });

  it('서버가 실패해도(또는 네트워크 오류여도) 예외를 던지지 않는다(로그아웃은 계속)', async () => {
    global.fetch = jest
      .fn()
      .mockResolvedValue({ ok: false, status: 500 }) as unknown as typeof fetch;
    await expect(revokeSmparkToken('rt')).resolves.toBeUndefined();

    global.fetch = jest.fn().mockRejectedValue(new Error('network')) as unknown as typeof fetch;
    await expect(revokeSmparkToken('rt')).resolves.toBeUndefined();
  });
});
