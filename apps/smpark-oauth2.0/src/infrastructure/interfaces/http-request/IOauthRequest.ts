import { Request } from 'express';

import type { AuthorizationRequestInput } from '@application/clients/usecases/VerifyAuthorizationRequestUseCase';

export interface IOauthRequest extends Request {
  query: Partial<AuthorizationRequestInput>;
}
