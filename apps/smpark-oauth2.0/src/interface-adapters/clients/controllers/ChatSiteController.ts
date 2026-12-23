import { inject, injectable } from 'inversify';

import CheckChatManagerUseCase from '@application/clients/usecases/CheckChatManagerUseCase';
import GetChatSiteUseCase from '@application/clients/usecases/GetChatSiteUseCase';
import IssueChatTicketUseCase from '@application/clients/usecases/IssueChatTicketUseCase';
import { DomainError } from '@domain/shared/errors/DomainError';

import type { IChatSiteController } from '@adapters/clients/interfaces/controllers/IChatSiteController';
import type { NextFunction, Request, Response } from 'express';

/**
 * 채팅 서버(리소스 서버)가 묻는 주소와, 채팅 관리자가 로그인하러 오는 주소.
 * - GET /oauth/chat/sites/:clientId  어느 주소의 사이트인지. 채팅을 쓰지 않으면 404
 * - GET /oauth/chat/manager          Bearer access 토큰의 주인이 답하는 사람인지
 * - GET /oauth/chat/login            로그인하고 사이트로 돌아간다
 */
@injectable()
class ChatSiteController implements IChatSiteController {
  constructor(
    @inject(GetChatSiteUseCase) private getChatSiteUseCase: GetChatSiteUseCase,
    @inject(CheckChatManagerUseCase) private checkChatManagerUseCase: CheckChatManagerUseCase,
    @inject(IssueChatTicketUseCase) private issueChatTicketUseCase: IssueChatTicketUseCase,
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

  /** 잘못된 요청이면 로그인 화면을 보여 주기 전에 알린다 */
  verifyLogin = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const text = (name: string) => {
        const value = req.query[name];
        return typeof value === 'string' ? value : undefined;
      };
      res.locals.chatLogin = await this.issueChatTicketUseCase.verify({
        clientId: text('client_id'),
        returnUrl: text('return_url'),
        codeChallenge: text('code_challenge'),
      });
      next();
    } catch (error) {
      next(error);
    }
  };

  login = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const url = await this.issueChatTicketUseCase.issue(res.locals.chatLogin, req.userId);
      res.set('Cache-Control', 'no-store');
      res.redirect(url);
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
