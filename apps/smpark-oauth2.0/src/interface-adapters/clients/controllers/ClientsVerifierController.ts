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
      const authorizeRequestDTO = new AuthorizationRequestDTO({
        id: req.userId,
        ...req.query,
        ...req.body,
      });

      const address_uri = await this.verifyAuthorizationRequestUseCase.execute(authorizeRequestDTO);
      req.session.address_uri = address_uri;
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
    const { client_id, scope, redirect_uri, state } = req.query;

    try {
      const scopeRequestDTO = new ScopeRequestDTO({
        id: req.userId,
        client_id,
        scope,
      });

      const { scope: comparedScope, isUpdated } =
        await this.compareScopeUseCase.execute(scopeRequestDTO);

      if (!isUpdated) {
        const codeGenerateRequestDTO = new CodeGenerationRequestDTO({
          id: req.userId,
          redirect_uri,
          client_id,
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
      });

      return res.render('oauth/consent', {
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
