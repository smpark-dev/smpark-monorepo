import { Request, Response, NextFunction } from 'express';
import { inject, injectable } from 'inversify';

import { ClientsRegistrationRequestDTO } from '@adapters/clients/dtos/ClientsRegistrationRequestDTO';
import GetMyClientUseCase from '@application/clients/usecases/GetMyClientUseCase';
import SaveClientUseCase from '@application/clients/usecases/SaveClientUseCase';

import type { IClientsRegistrationController } from '@adapters/clients/interfaces/controllers/IClientsRegistrationController';

@injectable()
class ClientsRegistrationController implements IClientsRegistrationController {
  constructor(
    @inject(GetMyClientUseCase) private getMyClientUseCase: GetMyClientUseCase,
    @inject(SaveClientUseCase) private saveClientUseCase: SaveClientUseCase,
  ) {}

  renderClientRegisterPage = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    try {
      const clients = await this.getMyClientUseCase.execute(req.userId);

      return res.render('oauth/register', {
        client: clients,
      });
    } catch (error) {
      next(error);
    }
  };

  registerClientsDetail = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void | Response> => {
    try {
      // 본문을 통째로 펼치지 않고 필요한 필드만 꺼낸다(허용 목록).
      // id는 항상 로그인한 사용자(req.userId)로 채워서, 본문에 id를 넣어도 다른 사람의 앱을 고칠 수 없다.
      const {
        application_name,
        redirect_uri,
        address_uri,
        clientAllowedScopes,
        grant_type,
        manager_list,
      } = req.body;

      const clientRegisterDTO = new ClientsRegistrationRequestDTO({
        id: req.userId,
        application_name,
        redirect_uri,
        address_uri,
        clientAllowedScopes,
        grant_type,
        manager_list,
      });
      await this.saveClientUseCase.execute(clientRegisterDTO);

      return res.status(200).send({ message: 'OAuth 등록 완료' });
    } catch (error) {
      next(error);
    }
  };
}

export default ClientsRegistrationController;
