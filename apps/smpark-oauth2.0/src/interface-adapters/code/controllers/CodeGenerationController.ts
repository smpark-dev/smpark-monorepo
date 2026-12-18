import { inject, injectable } from 'inversify';

import { CodeGenerationRequestDTO } from '@adapters/code/dtos/CodeGenerationRequestDTO';
import IssueAuthorizationCodeUseCase from '@application/code/usecases/IssueAuthorizationCodeUseCase';

import type { Request, Response, NextFunction } from 'express';

@injectable()
class CodeGenerationController {
  constructor(
    @inject(IssueAuthorizationCodeUseCase)
    private issueAuthorizationCodeUseCase: IssueAuthorizationCodeUseCase,
  ) {}

  generateCode = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void | Response> => {
    try {
      const codeGenerateRequestDTO = new CodeGenerationRequestDTO({
        id: req.userId,
        redirect_uri: req.session.redirect_uri,
        client_id: req.session.client_id,
        code_challenge: req.session.code_challenge,
      });

      const verifyCodeResponse =
        await this.issueAuthorizationCodeUseCase.execute(codeGenerateRequestDTO);
      const { code, redirect_uri } = verifyCodeResponse;

      return res.redirect(`${redirect_uri}?code=${code}&state=${req.session.state}`);
    } catch (error) {
      next(error);
    }
  };
}
export default CodeGenerationController;
