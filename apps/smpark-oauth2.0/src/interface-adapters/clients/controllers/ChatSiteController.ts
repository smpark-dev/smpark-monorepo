import { inject, injectable } from 'inversify';

import CheckChatManagerUseCase from '@application/clients/usecases/CheckChatManagerUseCase';
import GetChatSiteUseCase from '@application/clients/usecases/GetChatSiteUseCase';
import { DomainError } from '@domain/shared/errors/DomainError';

import type { IChatSiteController } from '@adapters/clients/interfaces/controllers/IChatSiteController';
import type { NextFunction, Request, Response } from 'express';

/**
 * 채팅 서버(리소스 서버)가 묻는 주소.
 * - GET /oauth/chat/sites/:clientId  어느 주소의 사이트인지. 채팅을 쓰지 않으면 404
 * - GET /oauth/chat/manager          Bearer access 토큰의 주인이 답하는 사람인지
 */
@injectable()
class ChatSiteController implements IChatSiteController {
  constructor(
    @inject(GetChatSiteUseCase) private getChatSiteUseCase: GetChatSiteUseCase,
    @inject(CheckChatManagerUseCase) private checkChatManagerUseCase: CheckChatManagerUseCase,
  ) {}

  getSite = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const site = await this.getChatSiteUseCase.execute(String(req.params.clientId));
      res.set('Cache-Control', 'no-store');
      if (site) res.json(site);
      else res.status(404).json({ error: 'not_found' });
    } catch (error) {
      next(error);
    }
  };

  checkManager = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    res.set('Cache-Control', 'no-store');
    const token = /^Bearer (\S+)$/i.exec(req.headers.authorization ?? '')?.[1];
    try {
      res.json(await this.checkChatManagerUseCase.execute(token));
    } catch (error) {
      if (!(error instanceof DomainError)) {
        next(error);
        return;
      }
      const code = token ? 'invalid_token' : 'invalid_request';
      res.set('WWW-Authenticate', `Bearer error="${code}"`);
      res.status(401).json({ error: code });
    }
  };
}

export default ChatSiteController;
