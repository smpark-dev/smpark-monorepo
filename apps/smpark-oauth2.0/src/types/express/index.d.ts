import type { IScope } from '@domain/shared/value-objects/BaseScope';
import 'express';
import 'express-session';

declare global {
  namespace Express {
    interface Request {
      referer?: string;
      state?: string;
      userId?: string;
    }
  }
}

declare module 'express-session' {
  interface SessionData {
    redirect_uri: string;
    scope: IScope;
    isUpdated: boolean;
    client_id: string;
    state?: string;
    // PKCE: 동의 화면을 거쳐 code를 발급할 때 함께 저장한다
    code_challenge?: string;
  }
}
