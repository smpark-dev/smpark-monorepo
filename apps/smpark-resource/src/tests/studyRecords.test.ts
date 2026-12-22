import { createApp } from '@app';
import { generateKeyPairSync } from 'crypto';
import { SignJWT } from 'jose';
import { MongoMemoryServer } from 'mongodb-memory-server-core';
import request from 'supertest';

import { createMongoStudyRecordRepository } from '@repositories/studyRecordRepository';
import { createStudyRecordService, MAX_VALUE_LENGTH } from '@services/studyRecordService';
import { createSpaceTokenVerifier } from '@services/verifySpaceToken';

import { createTestIssuer } from './helpers/tokens';

/**
 * 공부 기록(내 답, 빈칸 채우기 결과, 메모)
 * 실제 MongoDB(메모리)에 저장해 보고, 토큰의 주인과 앱이 맞을 때만 다룰 수 있는지 확인한다.
 */
const SPACE = 'space-client';
const spaceKeys = generateKeyPairSync('ed25519');
const publicKeyOf = ({ publicKey }: typeof spaceKeys) =>
  publicKey.export({ type: 'spki', format: 'der' }).toString('base64');
const KEY = { topic: 'network', chapter: 'web-request', item: 'answer:dns' };

describe('공부 기록 API', () => {
  let mongod: MongoMemoryServer;
  let repository: ReturnType<typeof createMongoStudyRecordRepository>;
  let issuer: Awaited<ReturnType<typeof createTestIssuer>>;
  let app: ReturnType<ReturnType<typeof createApp>['callback']>;

  const tokenOf = async (sub: string, clientId = SPACE) =>
    `Bearer ${await issuer.sign({ client_id: clientId }, { sub })}`;
  const save = async (sub: string, body: unknown, clientId?: string) =>
    request(app)
      .put('/study/records')
      .set('Authorization', await tokenOf(sub, clientId))
      .send(body as object);
  const list = async (sub: string, query = '') => {
    const res = await request(app)
      .get(`/study/records${query}`)
      .set('Authorization', await tokenOf(sub))
      .expect(200);
    return res.body.records as Array<{ item: string; value: string }>;
  };

  beforeAll(async () => {
    mongod = await MongoMemoryServer.create();
    repository = createMongoStudyRecordRepository(mongod.getUri(), 'study-test');
    issuer = await createTestIssuer();
    app = createApp({
      images: { listImages: async () => [] },
      study: {
        records: createStudyRecordService(repository),
        clientId: SPACE,
        verifySpaceToken: createSpaceTokenVerifier(publicKeyOf(spaceKeys)),
      },
      validateToken: issuer.validateToken,
      allowedOrigins: [],
    }).callback();
  }, 60_000);

  afterAll(async () => {
    await repository?.close();
    await mongod?.stop();
  });

  it('저장하고, 같은 칸을 다시 저장하면 덮어쓴다', async () => {
    expect((await save('minji', { ...KEY, value: '처음 답' })).status).toBe(204);
    expect((await save('minji', { ...KEY, value: '고친 답' })).status).toBe(204);

    const records = await list('minji', '?topic=network&chapter=web-request');

    expect(records).toHaveLength(1);
    expect(records[0]).toMatchObject({ ...KEY, value: '고친 답' });
    expect(records[0]).not.toHaveProperty('sub');
  });

  it('남의 기록은 보이지 않고, 같은 칸에 적어도 섞이지 않는다', async () => {
    await save('owner', { ...KEY, value: '내 메모' });
    await save('other', { ...KEY, value: '다른 사람의 답', sub: 'owner' });

    expect((await list('owner')).map((record) => record.value)).toEqual(['내 메모']);
    expect((await list('other')).map((record) => record.value)).toEqual(['다른 사람의 답']);
  });

  it('빈 글을 저장하면 기록이 지워진다', async () => {
    await save('cleaner', { ...KEY, value: '지울 답' });
    await save('cleaner', { ...KEY, value: '  ' });

    expect(await list('cleaner')).toEqual([]);
  });

  it('장을 고르면 그 장의 기록만, 고르지 않으면 모두 준다', async () => {
    await save('reader', { ...KEY, value: 'a' });
    await save('reader', { topic: 'os', chapter: 'deadlock', item: 'memo', value: 'b' });

    expect(await list('reader', '?topic=os&chapter=deadlock')).toHaveLength(1);
    expect(await list('reader')).toHaveLength(2);
  });

  it('다른 앱에 발급한 토큰은 403(개인 메모를 읽지 못하게)', async () => {
    expect((await save('minji', { ...KEY, value: 'x' }, 'another-app')).status).toBe(403);
    await request(app)
      .get('/study/records')
      .set('Authorization', await tokenOf('minji', 'another-app'))
      .expect(403);
  });

  it('토큰이 없으면 401', async () => {
    await request(app).get('/study/records').expect(401);
    await request(app).put('/study/records').send(KEY).expect(401);
  });

  it.each([
    ['모르는 종류의 칸', { ...KEY, item: 'admin', value: 'x' }],
    ['DB 조건을 넣은 칸', { ...KEY, item: { $ne: '' }, value: 'x' }],
    ['경로가 섞인 장 이름', { ...KEY, chapter: '../secret', value: 'x' }],
    ['글이 아닌 값', { ...KEY, value: { a: 1 } }],
    ['너무 긴 글', { ...KEY, value: 'a'.repeat(MAX_VALUE_LENGTH + 1) }],
  ])('%s은 400', async (_, body) => {
    expect((await save('minji', body)).status).toBe(400);
  });

  it('조회 조건을 두 번 적어 배열로 만들어도 400', async () => {
    await request(app)
      .get('/study/records?topic=a&topic=b&chapter=c')
      .set('Authorization', await tokenOf('minji'))
      .expect(400);
  });

  it('너무 큰 요청은 다 읽지 않고 413', async () => {
    const res = await save('minji', { ...KEY, value: 'a'.repeat(200_000) });

    expect(res.status).toBe(413);
  });

  it('한글 2만 자는 저장된다', async () => {
    const value = '가'.repeat(MAX_VALUE_LENGTH);

    expect((await save('writer', { ...KEY, value })).status).toBe(204);
    expect((await list('writer'))[0].value).toHaveLength(MAX_VALUE_LENGTH);
  });

  it('설정이 없으면 주소가 없다(404)', async () => {
    const off = createApp({
      images: { listImages: async () => [] },
      validateToken: issuer.validateToken,
      allowedOrigins: [],
    }).callback();

    await request(off)
      .get('/study/records')
      .set('Authorization', await tokenOf('minji'))
      .expect(404);
  });

  describe('구글·깃허브로 로그인한 사람(space가 서명한 증명서)', () => {
    const now = () => Math.floor(Date.now() / 1000);
    const proof = (sub: string, claims: object = {}, keys = spaceKeys) =>
      new SignJWT({
        iss: 'smpark-space',
        aud: 'smpark-resource',
        sub,
        iat: now(),
        exp: now() + 60,
        ...claims,
      })
        .setProtectedHeader({ alg: 'EdDSA' })
        .sign(keys.privateKey);
    const get = (token: string, path = '/study/records') =>
      request(app).get(path).set('Authorization', `Bearer ${token}`);

    it('저장하고 다시 읽는다. 번호가 같아도 로그인한 곳이 다르면 다른 사람이다', async () => {
      await request(app)
        .put('/study/records')
        .set('Authorization', `Bearer ${await proof('google:123')}`)
        .send({ ...KEY, value: '구글로 쓴 답' })
        .expect(204);

      expect((await get(await proof('google:123'))).body.records).toHaveLength(1);
      expect((await get(await proof('github:123'))).body.records).toEqual([]);
      expect(await list('123')).toEqual([]);
    });

    it.each([
      ['인증 서버의 사용자인 척', () => proof('minji')],
      ['번호가 없음', () => proof('google:')],
      ['다른 열쇠로 서명', () => proof('google:123', {}, generateKeyPairSync('ed25519'))],
      ['만료됨', () => proof('google:123', { iat: now() - 90, exp: now() - 30 })],
      [
        '만료를 길게 적은 오래된 것',
        () => proof('google:123', { iat: now() - 600, exp: now() + 9999 }),
      ],
      ['다른 서버용', () => proof('google:123', { aud: 'other' })],
      [
        '인증 서버의 이름으로 발급',
        () => proof('google:123', { iss: 'https://auth.example.test' }),
      ],
    ])('%s이면 401', async (_, make) => {
      await get(await make()).expect(401);
    });

    it('공부 기록이 아닌 API에는 쓸 수 없다', async () => {
      await get(await proof('google:123'), '/service/image').expect(401);
    });
  });
});
