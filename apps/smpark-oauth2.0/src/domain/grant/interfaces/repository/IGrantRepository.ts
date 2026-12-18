import BaseClientId from '@domain/shared/value-objects/BaseClientId';
import BaseId from '@domain/shared/value-objects/BaseId';
import BaseScope from '@domain/shared/value-objects/BaseScope';

/**
 * 동의(grant) 저장소: "이 사용자가 이 앱에게 어떤 범위를 공유하기로 동의했나"
 * 동의는 사용자 × 앱 단위다. 앱 A에 동의한 범위가 앱 B에 적용되면 안 된다.
 */
export interface IGrantRepository {
  // 이 사용자가 이 앱에 동의한 범위. 동의한 적이 없으면 null
  findByUserAndClient(userId: BaseId, clientId: BaseClientId): Promise<BaseScope | null>;
  // 새로 동의한 범위를 기존 동의에 더한다(없으면 만든다). 기존 동의를 줄이지 않는다.
  // 읽고-합치고-쓰기를 나누지 않고 한 번에 처리해야 동시 요청에도 동의가 빠지지 않는다.
  mergeScope(userId: BaseId, clientId: BaseClientId, scope: BaseScope): Promise<void>;
}
