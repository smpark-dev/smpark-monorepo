import { DEFAULT_SCOPE } from '@constants/scopes';
import BaseScope, { IScope } from '@domain/shared/value-objects/BaseScope';

class AllowedScope extends BaseScope {
  private allowedScope: IScope;

  constructor(allowedScope: IScope) {
    super(allowedScope);
    this.allowedScope = allowedScope;
  }

  validateRequestedScope(requestScope: string): IScope {
    const requestScopesArray = requestScope.toLowerCase().split(' ');
    // 공용 상수를 고쳐 쓰지 않도록, 호출할 때마다 새 객체를 만든다
    const resultScope: IScope = { ...DEFAULT_SCOPE };

    Object.keys(this.allowedScope).forEach((key) => {
      resultScope[key] = this.allowedScope[key] === true && requestScopesArray.includes(key);
    });

    if (!resultScope.id) {
      resultScope.id = true;
    }

    return resultScope;
  }
}

export default AllowedScope;
