import { createSecretKey } from 'crypto';
import { createLocalJWKSet, exportJWK, exportSPKI, generateKeyPair, SignJWT } from 'jose';

import { createValidateToken } from '@middleware/validateToken';
import { createAccessTokenVerifier } from '@services/verifyAccessToken';

import type { KeyLike } from 'jose';
import type Koa from 'koa';

/**
 * 리소스 서버의 access 토큰 검증
 * 예전: 공유 비밀키(HS256)로만 확인하고, 미들웨어는 "Bearer 형식"만 봤다.
 * 지금: 인증 서버 공개키(JWKS)로 RS256 서명 + 발급자(iss) + exp·sub·aud를 확인한다.
 * (테스트에서는 인증 서버 대신 메모리에 만든 키로 JWKS를 흉내 낸다)
 */
const ISSUER = 'https://auth.example.test';
const KID = 'test-kid';

let privateKey: KeyLike;
let publicKeyPem: string;
let middleware: ReturnType<typeof createValidateToken>;

beforeAll(async () => {
  const pair = await generateKeyPair('RS256');
  privateKey = pair.privateKey;
  publicKeyPem = await exportSPKI(pair.publicKey);
  const jwk = { ...(await exportJWK(pair.publicKey)), kid: KID, alg: 'RS256', use: 'sig' };
  middleware = createValidateToken(
    createAccessTokenVerifier(createLocalJWKSet({ keys: [jwk] }), ISSUER),
  );
});

// 정상 토큰 기본값. 각 테스트에서 하나씩 바꿔 본다
const sign = (
  claims: Record<string, unknown> = {},
  { key = privateKey, kid = KID, iss = ISSUER, aud = 'app-1', exp = '5m' as string | number } = {},
) => {
  const jwt = new SignJWT({ scope: { id: true }, ...claims })
    .setProtectedHeader({ alg: 'RS256', kid })
    .setSubject('user-1')
    .setIssuer(iss)
    .setExpirationTime(exp);
  if (aud) jwt.setAudience(aud);
  return jwt.sign(key);
};

// 미들웨어를 실행하고 결과(상태·next 호출 여부)를 돌려준다
const run = async (authorization?: string) => {
  const headers: Record<string, string> = {};
  const ctx = {
    header: authorization ? { authorization } : {},
    state: {} as Record<string, unknown>,
    status: 404,
    body: undefined as unknown,
    set: (name: string, value: string) => {
      headers[name] = value;
    },
  } as unknown as Koa.Context;
  const next = jest.fn();
  await middleware(ctx, next);
  return { ctx, next, headers };
};

describe('리소스 서버 access 토큰 검증', () => {
  it('인증 서버 키로 서명한 정상 토큰은 통과하고 내용을 넘긴다', async () => {
    const { ctx, next } = await run(`Bearer ${await sign()}`);
    expect(next).toHaveBeenCalled();
    expect(ctx.state.tokenPayload).toMatchObject({ sub: 'user-1', aud: 'app-1' });
  });

  it('Authorization 헤더가 없으면 401', async () => {
    const { ctx, next, headers } = await run();
    expect(next).not.toHaveBeenCalled();
    expect(ctx.status).toBe(401);
    expect(headers['WWW-Authenticate']).toContain('Bearer');
  });

  it('다른 키로 서명한 토큰은 401', async () => {
    const other = await generateKeyPair('RS256');
    const { ctx, next } = await run(`Bearer ${await sign({}, { key: other.privateKey })}`);
    expect(next).not.toHaveBeenCalled();
    expect(ctx.status).toBe(401);
    expect(ctx.body).toMatchObject({ error: 'invalid_token' });
  });

  it('공개키를 비밀키처럼 써서 HS256으로 만든 위조 토큰은 401 (알고리즘 바꿔치기)', async () => {
    const forged = await new SignJWT({ scope: { id: true } })
      .setProtectedHeader({ alg: 'HS256', kid: KID })
      .setSubject('user-1')
      .setIssuer(ISSUER)
      .setAudience('app-1')
      .setExpirationTime('5m')
      .sign(createSecretKey(Buffer.from(publicKeyPem)));
    const { ctx, next } = await run(`Bearer ${forged}`);
    expect(next).not.toHaveBeenCalled();
    expect(ctx.status).toBe(401);
  });

  it('발급자(iss)가 다르면 401', async () => {
    const { ctx } = await run(`Bearer ${await sign({}, { iss: 'https://evil.example' })}`);
    expect(ctx.status).toBe(401);
  });

  it('만료된 토큰은 401', async () => {
    const past = Math.floor(Date.now() / 1000) - 60;
    const { ctx } = await run(`Bearer ${await sign({}, { exp: past })}`);
    expect(ctx.status).toBe(401);
  });

  it('aud(받을 앱)가 없는 토큰은 401', async () => {
    const { ctx } = await run(`Bearer ${await sign({}, { aud: '' })}`);
    expect(ctx.status).toBe(401);
  });

  it('Bearer 형식이 아니면 401', async () => {
    const { ctx } = await run(`Basic ${await sign()}`);
    expect(ctx.status).toBe(401);
  });
});
