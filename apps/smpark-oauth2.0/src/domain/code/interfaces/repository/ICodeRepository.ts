import Code from '@domain/code/entities/Code';
import AuthorizationCode from '@domain/code/value-objects/AuthorizationCode';
import BaseClientId from '@domain/shared/value-objects/BaseClientId';
import BaseId from '@domain/shared/value-objects/BaseId';

export interface ICodeRepository {
  /**
   * code를 찾으면서 바로 지운다(원자적). 요청한 앱(clientId)의 code일 때만 꺼낸다.
   * 동시에 여러 요청이 와도 한 요청만 code를 받는다.
   */
  consume(
    code: AuthorizationCode,
    clientId: BaseClientId,
  ): Promise<{ code: Code; userId: BaseId } | null>;
  update(code: Code, userId: BaseId, clientId: BaseClientId): Promise<boolean>;
}
