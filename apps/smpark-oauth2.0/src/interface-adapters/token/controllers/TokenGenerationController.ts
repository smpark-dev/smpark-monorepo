import { inject, injectable } from 'inversify';

import { HttpError } from '@adapters/shared/errors/HttpError';
import { TokenVerifierRequestDTO } from '@adapters/token/dtos/TokenVerifierRequestDTO';
import IssueTokenUseCase from '@application/token/usecases/IssueTokenUseCase';
import { ERROR_MESSAGES } from '@constants/errorMessages';

import type { ITokenGenerationController } from '@adapters/token/interfaces/ITokenGenerationController';
import type { Request, Response, NextFunction } from 'express';

@injectable()
class TokenGenerationController implements ITokenGenerationController {
  constructor(@inject(IssueTokenUseCase) private issueTokenUseCase: IssueTokenUseCase) {}

  // POST /oauth/token: 앱 인증 정보는 Basic 인증 헤더로, 나머지는 본문으로 받는다
  issueToken = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void | Response> => {
    // 오류 처리기가 표준 오류 코드(error)를 붙이도록 토큰 요청임을 표시한다
    res.locals.oauthTokenEndpoint = true;
    try {
      const authHeader = req.headers?.authorization;
      if (!authHeader || !authHeader.startsWith('Basic ')) {
        throw new HttpError(401, ERROR_MESSAGES.VALIDATION.FORMAT.AUTHENTICATION, 'invalid_client');
      }

      const base64Credentials = authHeader.split(' ')[1];
      const credentials = Buffer.from(base64Credentials, 'base64').toString('ascii');
      const [client_id, client_secret] = credentials.split(':');

      const tokenRequestDTO = new TokenVerifierRequestDTO({
        ...req.body,
        client_id,
        client_secret,
      });

      const tokens = await this.issueTokenUseCase.execute(tokenRequestDTO);
      return res.json({
        access_token: tokens.accessToken,
        refresh_token: tokens.refreshToken,
        expires_at: tokens.expiresAt,
        token_type: 'Bearer',
      });
    } catch (error) {
      return next(error);
    }
  };
}

export default TokenGenerationController;
