import { inject, injectable } from 'inversify';

import { TYPES } from '@constants/di';
import { CHAT_ALERT_AUDIENCE, CHAT_ALERT_SECONDS } from '@constants/token';

import type {
  AlertedRoom,
  ChatAlert,
  ChatReply,
  IChatAlertService,
} from '@domain/shared/interfaces/services/IChatAlertService';
import type { IEnvService } from '@domain/shared/interfaces/services/IEnvService';
import type { IJsonWebTokenService } from '@domain/shared/interfaces/services/IJsonWebTokenService';

const TIMEOUT_MS = 5_000;

type AlertsBody = {
  sites: Array<{ client_id: string; managers: string[]; rooms: ChatAlert['rooms'] }>;
};

type RepliesBody = {
  rooms: Array<{ id: string; client_id: string; email: string; page: string; seq: number }>;
};

/**
 * 채팅 서버에 HTTP로 묻는다. 두 서버가 나눠 가진 비밀값은 없다.
 * access 토큰을 서명하는 개인키로 짧은 토큰을 만들어 보내고, 채팅 서버는 이미 아는 공개키(JWKS)로 확인한다.
 */
@injectable()
class HttpChatAlertService implements IChatAlertService {
  constructor(
    @inject(TYPES.IEnvService) private envService: IEnvService,
    @inject(TYPES.IJsonWebTokenService) private jsonWebTokenService: IJsonWebTokenService,
  ) {}

  isEnabled(): boolean {
    return Boolean(this.envService.getChatServerUrl());
  }

  async findUnanswered(): Promise<ChatAlert[]> {
    const response = await this.request('/chat/alerts');
    const { sites } = (await response.json()) as AlertsBody;
    return sites.map(({ client_id: clientId, managers, rooms }) => ({
      clientId,
      managers,
      rooms,
    }));
  }

  async markSent(rooms: AlertedRoom[]): Promise<void> {
    await this.report('/chat/alerts/sent', rooms);
  }

  async findUnreadReplies(): Promise<ChatReply[]> {
    const response = await this.request('/chat/alerts/replies');
    const { rooms } = (await response.json()) as RepliesBody;
    return rooms.map(({ client_id: clientId, ...room }) => ({ clientId, ...room }));
  }

  async markReplySent(room: AlertedRoom): Promise<void> {
    await this.report('/chat/alerts/replies/sent', [room]);
  }

  private async report(path: string, rooms: AlertedRoom[]): Promise<void> {
    await this.request(path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ rooms: rooms.map(({ id, seq }) => ({ id, seq })) }),
    });
  }

  private async request(path: string, init: RequestInit = {}): Promise<Response> {
    const { privateKeyPem, keyId } = this.envService.getOAuthAccessKey();
    const token = this.jsonWebTokenService.generateToken(
      { iss: this.envService.getIssuer(), aud: CHAT_ALERT_AUDIENCE },
      privateKeyPem,
      CHAT_ALERT_SECONDS,
      { algorithm: 'RS256', keyId },
    );
    const response = await fetch(new URL(path, this.envService.getChatServerUrl()), {
      ...init,
      headers: { ...init.headers, Authorization: `Bearer ${token}` },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!response.ok) throw new Error(`채팅 서버가 ${path}에 ${response.status}로 답했습니다`);
    return response;
  }
}

export default HttpChatAlertService;
