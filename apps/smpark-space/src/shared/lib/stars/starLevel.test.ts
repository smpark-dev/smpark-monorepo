import { parseStarLevel } from './starLevel';

describe('parseStarLevel', () => {
  it('저장된 값을 읽는다. 0은 "별 없음"이라 원래 개수로 바꾸지 않는다', () => {
    expect(parseStarLevel('150')).toBe(150);
    expect(parseStarLevel('0')).toBe(0);
  });

  it.each([null, '', 'abc', '-10', '99999', 'Infinity'])('%p이면 원래 개수로 본다', (saved) => {
    expect(parseStarLevel(saved)).toBe(100);
  });
});
