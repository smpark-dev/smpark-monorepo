import { DomainError } from '@domain/shared/errors/DomainError';
import Name from '@domain/user/value-objects/Name';
import Password from '@domain/user/value-objects/Password';

/**
 * 정리 5단계: 값 객체가 DTO에 기대지 않고 스스로 빈 값을 막는지 확인한다.
 * - Password: 조건이 '&&'로 묶여 정확히 ''일 때만 막고 null/undefined/공백은 통과시켰다
 * - Name: ''가 아니라 '0'과 비교해서 공백만 있는 이름을 통과시켰다
 */
describe('사용자 값 객체의 빈 값 검사', () => {
  it.each([undefined, null, '', '   '])('Password는 %p를 거부한다', (value) => {
    expect(() => Password.validate(value)).toThrow(DomainError);
  });

  it.each([undefined, null, '', '   '])('Name은 %p를 거부한다', (value) => {
    expect(() => Name.validate(value)).toThrow(DomainError);
  });

  it('정상 값은 통과한다', () => {
    expect(Password.validate('Demo1234!').getValue()).toBe('Demo1234!');
    expect(Name.validate(' 홍길동 ').getValue()).toBe('홍길동');
  });
});
