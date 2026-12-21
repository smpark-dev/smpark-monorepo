import { inject, injectable } from 'inversify';

import { HttpError } from '@adapters/shared/errors/HttpError';
import { TokenVerifierRequestDTO } from '@adapters/token/dtos/TokenVerifierRequestDTO';
import IssueTokenUseCase from '@application/token/usecases/IssueTokenUseCase';
import RevokeTokenUseCase from '@application/token/usecases/RevokeTokenUseCase';
import { ERROR_MESSAGES } from '@constants/errorMessages';

import type { ITokenGenerationController } from '@adapters/token/interfaces/ITokenGenerationController';
import type { Request, Response, NextFunction } from 'express';

@injectable()
class TokenGenerationController implements ITokenGenerationController {
  constructor(
    @inject(IssueTokenUseCase) private issueTokenUseCase: IssueTokenUseCase,
    @inject(RevokeTokenUseCase) private revokeTokenUseCase: RevokeTokenUseCase,
  ) {}

  // 앱 인증 정보(client_id:client_secret)를 Basic 인증 헤더에서 꺼낸다(토큰 발급·폐기 공통)
  private static readBasicAuth(req: Request): { client_id: string; client_secret: string } {
    const authHeader = req.headers?.authorization;
    if (!authHeader || !authHeader.startsWith('Basic ')) {
      throw new HttpError(401, ERROR_MESSAGES.VALIDATION.FORMAT.AUTHENTICATION, 'invalid_client');
    }
    const credentials = Buffer.from(authHeader.split(' ')[1], 'base64').toString('ascii');
    const [client_id, client_secret] = credentials.split(':');
    return { client_id, client_secret };
  }

  // POST /oauth/token: 앱 인증 정보는 Basic 인증 헤더로, 나머지는 본문으로 받는다
  issueToken = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void | Response> => {
    // 오류 처리기가 표준 오류 코드(error)를 붙이도록 토큰 요청임을 표시한다
    res.locals.oauthTokenEndpoint = true;
    try {
      const { client_id, client_secret } = TokenGenerationController.readBasicAuth(req);

      const tokenRequestDTO = new TokenVerifierRequestDTO({
        ...req.body,
        client_id,
        client_secret,
      });

      const tokens = await this.issueTokenUseCase.execute(tokenRequestDTO, { ip: req.ip });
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

  // POST /oauth/revoke (RFC 7009): 성공하면 본문 없이 200
  revokeToken = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    res.locals.oauthTokenEndpoint = true;
    try {
      const { client_id, client_secret } = TokenGenerationController.readBasicAuth(req);
      if (!client_id || !client_secret) {
        throw new HttpError(401, ERROR_MESSAGES.VALIDATION.FORMAT.AUTHENTICATION, 'invalid_client');
      }
      await this.revokeTokenUseCase.execute(
        {
          client_id,
          client_secret,
          token: req.body?.token,
          token_type_hint: req.body?.token_type_hint,
        },
        { ip: req.ip },
      );
      res.status(200).end();
    } catch (error) {
      next(error);
    }
  };
}

export default TokenGenerationController;
