import BaseClientId from '@domain/shared/value-objects/BaseClientId';
import BaseId from '@domain/shared/value-objects/BaseId';
import AuthToken from '@domain/token/value-objects/AuthToken';

// 저장된 refresh 토큰을 "사용함"으로 표시하기 직전의 상태
export type UsedRefreshToken = {
  userId: BaseId;
  familyId: string; // 같은 로그인에서 회전으로 이어진 토큰 묶음 id
  usedAt: Date | null; // 처음 쓴 시각. 이번이 첫 사용이면 null
};

/**
 * refresh 토큰 저장소
 * - 토큰 하나당 문서 하나(사용자 × 앱 단위로 여러 개가 공존한다)
 * - 원문이 아니라 해시만 저장한다(저장 방식은 구현체가 정한다)
 */
export interface ITokenRepository {
  save(data: {
    refreshToken: AuthToken;
    userId: BaseId;
    clientId: BaseClientId;
    familyId: string;
    expiresAt: Date;
  }): Promise<void>;
  /**
   * 이 앱(clientId)의 refresh 토큰을 찾아 "사용함"(usedAt)으로 표시하고, 표시하기 전 상태를 돌려준다.
   * 찾기와 표시가 한 번에(원자적으로) 일어나서, 동시 요청 중 하나만 첫 사용(usedAt = null)을 본다.
   * 없으면 null
   */
  markUsed(
    refreshToken: AuthToken,
    clientId: BaseClientId,
    now: Date,
  ): Promise<UsedRefreshToken | null>;
  // 같은 묶음(familyId)의 refresh 토큰을 모두 폐기한다(재사용 감지 시)
  revokeFamily(familyId: string): Promise<void>;
  /**
   * 앱이 폐기를 요청한 refresh 토큰이 속한 묶음 전체를 폐기한다(RFC 7009).
   * 이 앱(clientId)에게 발급한 토큰일 때만 폐기하고, 없거나 다른 앱의 것이면 아무것도 하지 않는다.
   */
  revokeFamilyOf(refreshToken: AuthToken, clientId: BaseClientId): Promise<void>;
}
