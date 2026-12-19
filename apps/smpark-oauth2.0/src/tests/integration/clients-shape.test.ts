import { oauthFlow } from '@tests/helpers/oauthFlow';
import { startTestServer, type TestServer } from '@tests/helpers/testServer';

/**
 * 데이터 모델 5단계: clients 컬렉션의 필드 이름을 camelCase로 통일하고 인덱스를 건다.
 * (OAuth API의 파라미터 이름 client_id, redirect_uri 등은 표준이라 HTTP 쪽은 그대로다)
 */
describe('clients 컬렉션 모양', () => {
  let server: TestServer;
  let flow: ReturnType<typeof oauthFlow>;

  const clients = () => server.database.getCollection('clients');

  beforeAll(async () => {
    server = await startTestServer();
    flow = oauthFlow(server);
  });

  afterAll(async () => {
    await server?.stop();
  });

  it('앱 문서는 camelCase 필드로 저장되고 예전 snake_case 필드는 없다', async () => {
    const app = await flow.registerApp('shapeown', 3061);

    const doc = await clients().findOne({ clientId: app.client_id });

    expect(doc).toMatchObject({
      ownerId: 'shapeown',
      clientId: app.client_id,
      applicationName: 'shapeown-app',
      redirectUri: app.redirectUri,
      addressUri: 'http://127.0.0.1:3061',
      allowedScopes: { id: true, email: true, name: true },
      grantType: 'authorization_code',
    });
    expect(doc?.clientSecretHash).toBeTruthy();
    ['id', 'client_id', 'client_secret_hash', 'application_name', 'redirect_uri'].forEach((old) => {
      expect(doc).not.toHaveProperty(old);
    });
  });

  it('clientId와 ownerId는 유일하다(인덱스)', async () => {
    const indexes = await clients().indexes();
    const unique = (name: string) => indexes.find((i) => i.name === name)?.unique;

    expect(unique('clients_client_id_unique')).toBe(true);
    expect(unique('clients_owner_unique')).toBe(true);
  });

  it('바뀐 이름으로도 로그인·토큰 발급 전체 흐름이 된다', async () => {
    const app = await flow.registerApp('shapeown2', 3062);
    const user = await flow.loginAs('shapeuser');

    const tokens = await flow.getTokens(user, app);

    expect(tokens.access_token).toBeTruthy();
  });
});
