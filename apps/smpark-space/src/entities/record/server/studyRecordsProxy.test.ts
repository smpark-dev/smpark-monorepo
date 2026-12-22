import { getToken } from 'next-auth/jwt';

import { proxyStudyRecords } from './studyRecordsProxy';

import type { NextRequest } from 'next/server';

jest.mock('next-auth/jwt', () => ({ getToken: jest.fn() }));

const TOKEN = { provider: 'smpark', accessToken: 'at', expiresAt: Date.now() + 60_000 };

const call = async (token: object | null, method = 'GET', body = '') => {
  jest.mocked(getToken).mockResolvedValue(token as never);
  const response = await proxyStudyRecords({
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
    ['다른 방법으로 로그인', { ...TOKEN, provider: 'google' }, 'login_required'],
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
});
