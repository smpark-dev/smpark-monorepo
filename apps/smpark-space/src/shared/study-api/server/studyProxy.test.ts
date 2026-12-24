import { generateKeyPairSync } from 'crypto';

import { decodeJwt, jwtVerify } from 'jose';
import { getToken } from 'next-auth/jwt';

import { createStudyProxy } from './studyProxy';

import type { NextRequest } from 'next/server';

jest.mock('next-auth/jwt', () => ({ getToken: jest.fn() }));

const TOKEN = { provider: 'smpark', accessToken: 'at', expiresAt: Date.now() + 60_000 };

const call = async (token: object | null, method = 'GET', body = '', options = {}) => {
  jest.mocked(getToken).mockResolvedValue(token as never);
  const response = await createStudyProxy(
    '/study/records',
    options,
  )({
    method,
    nextUrl: { search: '?topic=network&chapter=http' },
    text: async () => body,
  } as NextRequest);
  return { status: response.status, body: await response.text() };
};

describe('공부 기록 요청 넘기기', () => {
  const fetchMock = jest.fn();

  beforeEach(() => {
    process.env.SMPARK_RESOURCE_BASE_URI = 'https://api.example.test';
    fetchMock.mockReset().mockResolvedValue(Response.json({ records: [] }));
    global.fetch = fetchMock;
  });
  afterEach(() => {
    delete process.env.SMPARK_RESOURCE_BASE_URI;
  });

  it('쿠키의 access 토큰을 붙여 리소스 서버를 부른다', async () => {
    expect(await call(TOKEN)).toEqual({ status: 200, body: '{"records":[]}' });

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe('https://api.example.test/study/records?topic=network&chapter=http');
    expect(init.headers.Authorization).toBe('Bearer at');
  });

  it('저장은 본문을 그대로 넘기고 204를 돌려준다', async () => {
    fetchMock.mockResolvedValue(new Response(null, { status: 204 }));

    expect((await call(TOKEN, 'PUT', '{"value":"답"}')).status).toBe(204);
    expect(fetchMock.mock.calls[0][1]).toMatchObject({ method: 'PUT', body: '{"value":"답"}' });
  });

  it.each([
    ['로그인하지 않음', null, 'login_required'],
    ['없앤 게스트 로그인의 남은 쿠키', { provider: 'guest', id: 'g1' }, 'login_required'],
    ['갱신에 실패한 세션', { ...TOKEN, error: 'RefreshTokenError' }, 'login_required'],
    ['만료된 토큰', { ...TOKEN, expiresAt: Date.now() - 1 }, 'token_expired'],
  ])('%s이면 401이고 리소스 서버를 부르지 않는다', async (_, token, error) => {
    expect(await call(token)).toEqual({ status: 401, body: JSON.stringify({ error }) });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('주소 설정이 없거나 기능이 꺼져 있으면 503(기기 저장으로 넘어간다)', async () => {
    fetchMock.mockResolvedValue(new Response('Not Found', { status: 404 }));
    expect((await call(TOKEN)).status).toBe(503);

    delete process.env.SMPARK_RESOURCE_BASE_URI;
    expect(await call(TOKEN)).toEqual({ status: 503, body: '{"error":"not_configured"}' });
  });

  it('리소스 서버가 멈췄으면 502(기록이 없는 것처럼 보이지 않게)', async () => {
    const spy = jest.spyOn(console, 'error').mockImplementation(() => undefined);
    fetchMock.mockRejectedValue(new Error('ECONNREFUSED'));

    expect((await call(TOKEN)).status).toBe(502);
    spy.mockRestore();
  });

  describe('구글·깃허브 로그인', () => {
    const { privateKey, publicKey } = generateKeyPairSync('ed25519');
    const GOOGLE = { provider: 'google', id: '123', accessToken: '구글의 토큰', expiresAt: 1 };

    beforeEach(() => {
      process.env.STUDY_SIGNING_KEY = privateKey
        .export({ type: 'pkcs8', format: 'der' })
        .toString('base64');
    });
    afterEach(() => {
      delete process.env.STUDY_SIGNING_KEY;
    });

    it('구글의 토큰 대신, 누구인지 적어 서명한 짧은 증명서를 붙인다', async () => {
      expect((await call(GOOGLE)).status).toBe(200);

      const [, proof] = fetchMock.mock.calls[0][1].headers.Authorization.split(' ');
      const { payload } = await jwtVerify(proof, publicKey);
      expect(payload).toMatchObject({
        iss: 'smpark-space',
        aud: 'smpark-resource',
        sub: 'google:123',
      });
      expect(Number(payload.exp) - Number(payload.iat)).toBe(60);
    });

    it('이메일은 필요하다고 한 곳에만, 확인된 것만 적는다', async () => {
      const token = { ...GOOGLE, email: 'a@example.com', verifiedEmail: 'b@example.com' };
      const emailIn = async (from: object, options = {}) => {
        fetchMock.mockClear();
        await call(from, 'GET', '', options);
        return decodeJwt(fetchMock.mock.calls[0][1].headers.Authorization.split(' ')[1]).email;
      };
      expect(await emailIn(token)).toBeUndefined();
      expect(await emailIn(token, { withEmail: true })).toBe('b@example.com');
      expect(await emailIn({ ...GOOGLE, email: 'a@example.com' }, { withEmail: true })).toBe(
        undefined,
      );
    });

    it('서명하는 도중에 초가 바뀌어도 수명은 60초다', async () => {
      // 읽을 때마다 1초씩 흐르는 시계
      const RealDate = Date;
      let clock = RealDate.now();
      const tick = () => (clock += 1000);
      global.Date = class extends RealDate {
        static now = tick;

        constructor(value?: number) {
          super(value ?? tick());
        }
      } as DateConstructor;
      await call(GOOGLE);
      global.Date = RealDate;

      const [, proof] = fetchMock.mock.calls[0][1].headers.Authorization.split(' ');
      const payload = decodeJwt(proof);
      expect(Number(payload.exp) - Number(payload.iat)).toBe(60);
    });

    it('서명 키가 없으면 503(기기 저장으로 넘어간다)', async () => {
      delete process.env.STUDY_SIGNING_KEY;

      expect((await call(GOOGLE)).status).toBe(503);
      expect(fetchMock).not.toHaveBeenCalled();
    });

    it.each([
      ['사용자 번호가 없으면', { provider: 'google' }],
      ['두 서버의 열쇠가 짝이 아니면', GOOGLE],
    ])('%s 502', async (_, token) => {
      const spy = jest.spyOn(console, 'error').mockImplementation(() => undefined);
      fetchMock.mockResolvedValue(Response.json({}, { status: 401 }));

      expect((await call(token)).status).toBe(502);
      spy.mockRestore();
    });
  });
});
