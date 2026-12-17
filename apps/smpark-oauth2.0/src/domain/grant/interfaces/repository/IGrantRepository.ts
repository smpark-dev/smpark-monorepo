import BaseClientId from '@domain/shared/value-objects/BaseClientId';
import BaseId from '@domain/shared/value-objects/BaseId';
import BaseScope from '@domain/shared/value-objects/BaseScope';

/**
 * 동의(grant) 저장소: "이 사용자가 이 앱에게 어떤 범위를 공유하기로 동의했나"
 * 동의는 사용자 × 앱 단위다. 앱 A에 동의한 범위가 앱 B에 적용되면 안 된다.
 */
export interface IGrantRepository {
  // 동의한 적이 없으면 null
  findScope(userId: BaseId, clientId: BaseClientId): Promise<BaseScope | null>;
  // 없으면 만들고, 있으면 범위를 바꾼다
  saveScope(userId: BaseId, clientId: BaseClientId, scope: BaseScope): Promise<void>;
}
