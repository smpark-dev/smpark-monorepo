import { inject, injectable } from 'inversify';

import { TYPES } from '@constants/di';

import type { IJwksController } from '@adapters/token/interfaces/IJwksController';
import type { IEnvService } from '@domain/shared/interfaces/services/IEnvService';
import type { Request, Response } from 'express';

/**
 * GET /.well-known/jwks.json: access 토큰을 검증할 공개키 목록(RFC 7517)
 * 리소스 서버는 토큰 헤더의 kid와 같은 키를 여기서 골라 서명을 확인한다.
 * 공개키라 누구에게 보여도 안전하다(개인키는 담지 않는다).
 */
@injectable()
class JwksController implements IJwksController {
  constructor(@inject(TYPES.IEnvService) private envService: IEnvService) {}

  getJwks = (_req: Request, res: Response): void => {
    // 리소스 서버가 매 요청마다 받아 가지 않도록 5분 캐시
    res.set('Cache-Control', 'public, max-age=300');
    res.json({ keys: [this.envService.getOAuthAccessKey().publicJwk] });
  };
}

export default JwksController;
