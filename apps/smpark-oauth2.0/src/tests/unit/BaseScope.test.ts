import BaseScope from '@domain/shared/value-objects/BaseScope';

// covers(): "이미 동의한 범위"가 "요청 범위"를 포함하는지
describe('BaseScope.covers', () => {
  const agreed = new BaseScope({ id: true, email: true, name: false });

  it('요청 범위가 동의 범위의 일부면 true', () => {
    expect(agreed.covers({ id: true, email: false, name: false })).toBe(true);
  });

  it('요청 범위가 동의 범위와 같으면 true', () => {
    expect(agreed.covers({ id: true, email: true, name: false })).toBe(true);
  });

  it('동의하지 않은 항목(name)을 요청하면 false', () => {
    expect(agreed.covers({ id: true, email: false, name: true })).toBe(false);
  });
});
