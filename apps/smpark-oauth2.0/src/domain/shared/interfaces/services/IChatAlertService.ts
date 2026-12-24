export type AlertedRoom = { id: string; seq: number };
// 어디로 로그인했는지. 아이디는 우리 계정에만 있다
export type VisitorLogin = { provider: 'smpark'; id: string } | { provider: 'google' | 'github' };
export type WaitingRoom = AlertedRoom & { number: number; login?: VisitorLogin };
export type ChatAlert = {
  clientId: string;
  // 앱에 등록하지 않았어도 늘 답하는 사람
  managers: string[];
  rooms: WaitingRoom[];
};

// 방문자가 아직 보지 않은 답. account는 로그인한 사람의 아이디이고, email은 우리 계정이 아닌 구글·깃허브 로그인에만 있다
export type ChatReply = AlertedRoom & {
  clientId: string;
  email?: string;
  account: string;
  // 마지막으로 글을 보낼 때 보던 화면의 주소
  page: string;
};

/** 채팅 서버(리소스 서버)에 있는, 답을 기다리는 대화 */
export interface IChatAlertService {
  // 채팅 서버의 주소를 정하지 않았으면 false. 알림을 끈다
  isEnabled(): boolean;
  findUnanswered(): Promise<ChatAlert[]>;
  // 알렸다고 적는다. 관리자가 볼 때까지 다시 나오지 않는다
  markSent(rooms: AlertedRoom[]): Promise<void>;
  findUnreadReplies(): Promise<ChatReply[]>;
  // 방문자가 볼 때까지 다시 나오지 않는다
  markReplySent(room: AlertedRoom): Promise<void>;
}
