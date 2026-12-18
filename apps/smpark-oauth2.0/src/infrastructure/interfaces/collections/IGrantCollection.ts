import type { IScope } from '@domain/shared/value-objects/BaseScope';

// grants 컬렉션: 사용자 × 앱마다 문서 하나 (userId + clientId unique 인덱스)
export interface IGrantCollection {
  userId: string;
  clientId: string;
  scope: IScope;
  updatedAt: Date;
}
