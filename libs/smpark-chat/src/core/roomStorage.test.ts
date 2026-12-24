import { createRoomStorage } from './roomStorage';

const memory = () => {
  const values = new Map<string, string>();
  return {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => void values.set(key, value),
    removeItem: (key: string) => void values.delete(key),
  };
};
const room = (id: string) => ({ roomId: id, token: `token-${id}` });

describe('대화를 기억하는 곳', () => {
  it('계정마다 따로 기억해, 계정을 바꾸거나 로그아웃하면 앞의 대화가 보이지 않는다', () => {
    const browser = memory();
    const of = (account?: string) => createRoomStorage('space', account, () => browser);
    of('smpark:tester').write(room('a'));
    expect(of('google:1').read()).toBeUndefined();
    expect(of().read()).toBeUndefined();
    of('google:1').write(room('b'));
    expect(of('smpark:tester').read()).toEqual(room('a'));
  });

  it('로그인하기 전의 대화는 처음 로그인한 계정으로 옮기고, 다음 사람에게는 보이지 않는다', () => {
    const browser = memory();
    const of = (account?: string) => createRoomStorage('space', account, () => browser);
    of().write(room('a'));
    expect(of('google:1').read()).toEqual(room('a'));
    expect(of().read()).toBeUndefined();
    expect(of('smpark:tester').read()).toBeUndefined();
    expect(of('google:1').read()).toEqual(room('a'));
  });

  it('이미 대화가 있는 계정은 로그인하기 전의 대화로 덮어쓰지 않는다', () => {
    const browser = memory();
    const of = (account?: string) => createRoomStorage('space', account, () => browser);
    of('google:1').write(room('a'));
    of().write(room('b'));
    expect(of('google:1').read()).toEqual(room('a'));
    expect(of().read()).toEqual(room('b'));
  });
});
