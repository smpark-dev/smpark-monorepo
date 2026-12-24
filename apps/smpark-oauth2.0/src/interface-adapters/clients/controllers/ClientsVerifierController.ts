import { Response, NextFunction } from 'express';
import { injectable, inject } from 'inversify';

import {
  AuthorizationRequestDTO,
  ScopeRequestDTO,
} from '@adapters/clients/dtos/ClientsVerifierRequestDTO';
import { CodeGenerationRequestDTO } from '@adapters/code/dtos/CodeGenerationRequestDTO';
import CompareScopeUseCase from '@application/clients/usecases/CompareScopeUseCase';
import VerifyAuthorizationRequestUseCase from '@application/clients/usecases/VerifyAuthorizationRequestUseCase';
import IssueAuthorizationCodeUseCase from '@application/code/usecases/IssueAuthorizationCodeUseCase';
import { TRANSLATIONS_SCOPE } from '@constants/scopes';

import type { IClientsVerifierController } from '@adapters/clients/interfaces/controllers/IClientsVerifierController';
import type { AuthorizationRequestInput } from '@application/clients/usecases/VerifyAuthorizationRequestUseCase';
import type { IOauthRequest } from '@infrastructure/interfaces/http-request/IOauthRequest';

@injectable()
class ClientsVerifierController implements IClientsVerifierController {
  constructor(
    @inject(VerifyAuthorizationRequestUseCase)
    private verifyAuthorizationRequestUseCase: VerifyAuthorizationRequestUseCase,
    @inject(CompareScopeUseCase) private compareScopeUseCase: CompareScopeUseCase,
    @inject(IssueAuthorizationCodeUseCase)
    private issueAuthorizationCodeUseCase: IssueAuthorizationCodeUseCase,
  ) {}

  verifyOauthRequest = async (
    req: IOauthRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void | Response> => {
    try {
      // GET은 주소(query), POST(앱 로그인 폼)는 본문(body)에 값이 있다. 앱 검증에 필요한 값만 꺼낸다
      const source: Partial<AuthorizationRequestInput> = { ...req.query, ...req.body };
      const authorizeRequestDTO = new AuthorizationRequestDTO({
        client_id: source.client_id,
        redirect_uri: source.redirect_uri,
        scope: source.scope,
        state: source.state,
        response_type: source.response_type,
        code_challenge: source.code_challenge,
        code_challenge_method: source.code_challenge_method,
      });

      // 앱 홈 주소는 이 요청 안에서 CSP를 만들 때만 쓴다(dynamicCSPMiddleware).
      // 세션에 넣으면 로그인 전 방문자마다 세션이 생기므로 res.locals로 넘긴다.
      res.locals.addressUri =
        await this.verifyAuthorizationRequestUseCase.execute(authorizeRequestDTO);
    } catch (error) {
      // 검증에 실패하면 여기서 끝낸다(다음 단계로 넘어가지 않도록 return)
      return next(error);
    }
    return next();
  };

  compareScope = async (
    req: IOauthRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void | Response> => {
    const { client_id, scope, redirect_uri, state, code_challenge } = req.query;

    try {
      const scopeRequestDTO = new ScopeRequestDTO({
        id: req.userId,
        client_id,
        scope,
      });

      const {
        appName,
        scope: comparedScope,
        isUpdated,
      } = await this.compareScopeUseCase.execute(scopeRequestDTO);

      if (!isUpdated) {
        const codeGenerateRequestDTO = new CodeGenerationRequestDTO({
          id: req.userId,
          redirect_uri,
          client_id,
          code_challenge,
        });

        const { code } = await this.issueAuthorizationCodeUseCase.execute(codeGenerateRequestDTO);

        return res.redirect(`${redirect_uri}?code=${code}&state=${state}`);
      }

      Object.assign(req.session, {
        scope: comparedScope,
        isUpdated,
        redirect_uri,
        client_id,
        state,
        code_challenge,
      });

      return res.render('oauth/consent', {
        appName,
        scope: comparedScope,
        updated: isUpdated,
        translations: TRANSLATIONS_SCOPE,
      });
    } catch (error) {
      next(error);
    }
  };
}

export default ClientsVerifierController;
