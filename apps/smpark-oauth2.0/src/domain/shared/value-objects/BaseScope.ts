import { ERROR_MESSAGES } from '@constants/errorMessages';
import { DomainError } from '@domain/shared/errors/DomainError';

export interface IScope extends Record<string, boolean> {
  id: boolean;
  email: boolean;
  name: boolean;
}

class BaseScope {
  #scope: IScope;

  constructor(scope: IScope) {
    this.#scope = { ...scope };
  }

  static validate(scope: IScope): BaseScope {
    if (!scope) {
      throw new DomainError('INVALID', ERROR_MESSAGES.NOT_FOUND.SCOPE);
    }

    if (
      typeof scope.id !== 'boolean' ||
      typeof scope.email !== 'boolean' ||
      typeof scope.name !== 'boolean'
    ) {
      throw new DomainError('INVALID', ERROR_MESSAGES.VALIDATION.FORMAT.SCOPE);
    }

    return new BaseScope(scope);
  }

  /**
   * 이 범위(이미 동의한 범위)가 requested에서 true인 항목을 모두 포함하는지 확인한다.
   * 예: 동의 { id, email }은 요청 { id }를 포함한다 → 다시 동의받을 필요가 없다.
   * (기존에는 두 범위가 "완전히 같은지"를 비교해서, 일부만 동의한 사용자는 매번 동의 화면을 봤다)
   */
  covers(requested: IScope): boolean {
    return Object.keys(requested).every((key) => !requested[key] || this.#scope[key] === true);
  }

  /**
   * 두 범위를 합친다(어느 한쪽이라도 true면 true).
   * 예: 기존 동의 { id }에 새로 { email }을 동의하면 { id, email }이 된다.
   */
  union(other: BaseScope): BaseScope {
    const merged = { ...this.#scope };
    const otherValue = other.getValue();
    Object.keys(otherValue).forEach((key) => {
      merged[key] = merged[key] === true || otherValue[key] === true;
    });
    return new BaseScope(merged);
  }

  getValue(): IScope {
    return { ...this.#scope };
  }

  hasScope(scope: keyof IScope): boolean {
    return this.#scope[scope];
  }
}
export default BaseScope;
