import crypto from 'crypto';

import request from 'supertest';

import { makeAccount, signUpVerified } from '@tests/helpers/accounts';
import { PKCE_PARAMS, PKCE_VERIFIER } from '@tests/helpers/pkce';

import type { TestServer } from '@tests/helpers/testServer';

/**
 * OAuth 흐름 테스트용 도우미: 가입·로그인 → 앱 등록 → code → 토큰 → refresh
 * 주의: 서버의 요청 제한이 IP당 1분 50회라서, 한 테스트 파일에서 요청을 너무 많이 보내면 429가 난다.
 */
export type OAuthClient = { client_id: string; client_secret: string; redirectUri: string };
export type OAuthTokens = { access_token: string; refresh_token: string };
type Agent = ReturnType<typeof request.agent>;

export const sha256 = (value: string): string =>
  crypto.createHash('sha256').update(value).digest('hex');

export const oauthFlow = (server: TestServer) => {
  const loginAs = async (id: string): Promise<Agent> => {
    const account = makeAccount(id);
    const agent = request.agent(server.app);
    await signUpVerified(server, account);
    await agent.post('/login').send({ id, password: account.password }).expect(200);
    return agent;
  };

  // 앱 주인이 자격 증명을 받고 앱을 등록한다(id·email·name 허용)
  const registerApp = async (owner: string, port: number): Promise<OAuthClient> => {
    const agent = await loginAs(owner);
    const redirectUri = `http://127.0.0.1:${port}/callback`;
    const cred = await agent
      .patch('/oauth/credential')
      .send({ client_id: true, client_secret: true, api_key: true })
      .expect(200);
    await agent
      .put('/oauth/register')
      .send({
        application_name: `${owner}-app`,
        redirect_uri: redirectUri,
        address_uri: `http://127.0.0.1:${port}`,
        clientAllowedScopes: { id: true, email: true, name: true },
      })
      .expect(200);
    return { ...cred.body.client, redirectUri };
  };

  // 로그인한 사용자가 앱에 동의하고 code를 받는다(토큰으로 바꾸지는 않는다)
  const getCode = async (user: Agent, app: OAuthClient): Promise<string> => {
    const query = new URLSearchParams({
      client_id: app.client_id,
      redirect_uri: app.redirectUri,
      response_type: 'code',
      ...PKCE_PARAMS,
      state: 'st',
      scope: 'id',
    });
    const res = await user.get(`/oauth/authorize?${query}`);
    // 이미 동의했으면 바로 302(code), 아니면 동의 화면(200) → 동의
    const location =
      res.status === 302
        ? res.headers.location
        : (await user.post('/oauth/consent').type('form').send({ consent: 'agree' })).headers
            .location;
    return new URL(location).searchParams.get('code') as string;
  };

  // codeVerifier: 기본은 인가 요청에 쓴 challenge와 짝이 맞는 값. PKCE 실패를 시험할 때만 바꾼다
  const exchangeCode = (app: OAuthClient, code: string, codeVerifier: string = PKCE_VERIFIER) =>
    request(server.app).post('/oauth/token').auth(app.client_id, app.client_secret).send({
      grant_type: 'authorization_code',
      code,
      redirect_uri: app.redirectUri,
      code_verifier: codeVerifier,
    });

  const refreshWith = (app: OAuthClient, refreshToken: string) =>
    request(server.app)
      .post('/oauth/token')
      .auth(app.client_id, app.client_secret)
      .send({ grant_type: 'refresh_token', refresh_token: refreshToken });

  const getTokens = async (user: Agent, app: OAuthClient): Promise<OAuthTokens> =>
    (await exchangeCode(app, await getCode(user, app)).expect(200)).body as OAuthTokens;

  return { loginAs, registerApp, getCode, exchangeCode, refreshWith, getTokens };
};
