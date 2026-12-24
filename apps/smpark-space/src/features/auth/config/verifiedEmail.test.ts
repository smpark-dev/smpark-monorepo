import { fetchGithubEmail, verifiedEmailOf } from './verifiedEmail';

const email = 'me@example.com';

describe('로그인한 곳이 확인한 이메일', () => {
  it('구글은 확인했다고 적힌 것만 쓴다', () => {
    const of = (profile: object) => verifiedEmailOf({ provider: 'google' }, profile);
    expect(of({ email, email_verified: true })).toBe(email);
    expect(of({ email, email_verified: false })).toBeUndefined();
    expect(of({ email })).toBeUndefined();
  });

  it('깃허브 프로필의 이메일은 쓰지 않고, 따로 확인한 것만 쓴다', () => {
    const of = (profile: object) => verifiedEmailOf({ provider: 'github' }, profile);
    expect(of({ email })).toBeUndefined();
    expect(of({ email: 'other@example.com', verifiedEmail: email })).toBe(email);
  });

  it('smpark 계정의 이메일은 다루지 않는다', () => {
    expect(verifiedEmailOf({ provider: 'smpark' }, { email })).toBeUndefined();
  });

  it('깃허브의 이메일 가운데 확인한 대표 이메일을 고르고, 묻지 못해도 로그인을 막지 않는다', async () => {
    const fetchMock = jest.fn();
    global.fetch = fetchMock;
    const old = { email: 'old@example.com', primary: false, verified: true };
    fetchMock.mockResolvedValueOnce(Response.json([old, { email, primary: true, verified: true }]));
    expect(await fetchGithubEmail('t')).toBe(email);
    fetchMock.mockResolvedValueOnce(
      Response.json([old, { email, primary: true, verified: false }]),
    );
    expect(await fetchGithubEmail('t')).toBeUndefined();
    fetchMock.mockResolvedValueOnce(Response.json({}, { status: 403 }));
    expect(await fetchGithubEmail('t')).toBeUndefined();
    fetchMock.mockRejectedValueOnce(new Error('끊김'));
    expect(await fetchGithubEmail('t')).toBeUndefined();
  });
});
