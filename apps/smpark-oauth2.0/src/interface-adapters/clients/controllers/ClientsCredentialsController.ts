import { Request, Response, NextFunction } from 'express';
import { inject, injectable } from 'inversify';

import { CredentialRequestDTO } from '@adapters/clients/dtos/ClientsCredentialRequestDTO';
import GenerateClientCredentialsUseCase from '@application/clients/usecases/GenerateClientCredentialsUseCase';

@injectable()
class ClientCredentialsController {
  constructor(
    @inject(GenerateClientCredentialsUseCase)
    private generateClientCredentialsUseCase: GenerateClientCredentialsUseCase,
  ) {}

  generateCredentials = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void | Response> => {
    try {
      const credentialRequestDTO = new CredentialRequestDTO(req.body, req.userId);
      const clients = await this.generateClientCredentialsUseCase.execute(credentialRequestDTO, {
        ip: req.ip,
      });

      return res.status(200).send({ client: clients });
    } catch (error) {
      next(error);
    }
  };
}

export default ClientCredentialsController;
