import { DEFAULT_SCOPE } from '@constants/scopes';
import AllowedScope from '@domain/clients/value-objects/AllowedScope';

// 결함 #6: 요청 범위를 계산할 때 공용 상수 DEFAULT_SCOPE 자체를 고쳐 쓰면 안 된다
describe('AllowedScope.validateRequestedScope', () => {
  const allowed = new AllowedScope({ id: true, email: true, name: true });

  it('요청한 항목 중 허용된 것만 true로 돌려준다 (id는 항상 포함)', () => {
    expect(allowed.validateRequestedScope('email')).toEqual({
      id: true,
      email: true,
      name: false,
    });
  });

  it('계산 후에도 공용 상수 DEFAULT_SCOPE는 그대로다', () => {
    allowed.validateRequestedScope('id email name');

    expect(DEFAULT_SCOPE).toEqual({ id: true, email: false, name: false });
  });

  it('호출할 때마다 새 객체를 돌려준다 (결과끼리 서로 영향을 주지 않는다)', () => {
    const first = allowed.validateRequestedScope('email');
    const second = allowed.validateRequestedScope('name');

    expect(first).not.toBe(second);
    expect(first).toEqual({ id: true, email: true, name: false });
  });
});

// 공용 상수는 잠겨 있어서, 실수로 고치려 해도 조용히 오염되지 않고 에러가 난다
describe('DEFAULT_SCOPE', () => {
  it('값을 바꾸려 하면 TypeError가 난다', () => {
    const mutable = DEFAULT_SCOPE as { email: boolean };

    expect(() => {
      mutable.email = true;
    }).toThrow(TypeError);
    expect(DEFAULT_SCOPE.email).toBe(false);
  });
});
