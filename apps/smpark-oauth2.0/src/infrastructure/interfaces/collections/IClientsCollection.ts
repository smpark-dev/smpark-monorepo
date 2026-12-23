import { GrantTypeOptions } from '@domain/clients/value-objects/GrantType';

// clients 컬렉션: 앱(OAuth 클라이언트) 하나당 문서 하나. 필드 이름은 camelCase로 통일한다.
// (OAuth API의 파라미터 이름 client_id, redirect_uri 등은 표준이라 HTTP 쪽에서는 그대로 쓴다)
export interface IClientsCollection {
  ownerId: string; // 앱을 등록한 사용자(users.id). 사용자당 앱 하나(unique)
  clientId?: string; // 자격 증명을 만들기 전에는 없다
  clientSecretHash?: string; // client_secret의 SHA-256 해시. 원문은 저장하지 않는다
  applicationName?: string;
  redirectUri?: string;
  addressUri?: string;
  allowedScopes?: { id: boolean; email: boolean; name: boolean };
  apiKey?: string;
  grantType?: GrantTypeOptions;
  managerList?: string[]; // 채팅에 답하는 사용자(users.id). 비어 있으면 채팅을 쓰지 않는다
  updatedAt?: Date; // 앱 정보를 마지막으로 저장한 때
}
