export type ChatSide = 'visitor' | 'manager';

// 서버에 저장된 글. seq는 방 안의 순번이라 순서와 빠진 글을 이것으로 안다
export type SavedMessage = {
  id: string;
  seq: number;
  from: ChatSide;
  text: string;
  sentAt: string;
};

// 화면에 보일 글. 아직 저장되지 않은 내 글에는 seq가 없다
export type ChatMessage = Omit<SavedMessage, 'seq'> & {
  seq?: number;
  status: 'sending' | 'sent' | 'failed';
};

// idle: 연결할 필요가 없음, waiting: 끊겨서 다시 연결하기를 기다림
export type Connection = 'idle' | 'connecting' | 'online' | 'waiting';

export type ChatState = {
  connection: Connection;
  messages: readonly ChatMessage[];
  // 저마다 어디까지 읽었는지
  managerReadSeq: number;
  visitorReadSeq: number;
  // 내가 아직 읽지 않은 답의 수
  unread: number;
  hasOlder: boolean;
  blocked: boolean;
  mail?: ReplyMail;
};

// 답이 오면 로그인한 이메일로 알리는지(on), 그만 받겠다고 했는지(off). 계정과 이은 적이 없으면 없다
export type ReplyMail = 'on' | 'off';

// 이 방의 주인임을 증명하는 토큰. 서버가 방을 만들 때 한 번만 준다
export type SavedRoom = { roomId: string; token: string };

export type ErrorEvent = { type: 'error'; id?: string; error: string; retryAfter?: number };
export type ServerEvent =
  | { type: 'ready' }
  | { type: 'message' | 'sent'; roomId: string; message: SavedMessage }
  | { type: 'read'; roomId: string; side: ChatSide; seq: number }
  | { type: 'login'; roomId: string; login: VisitorLogin }
  | ErrorEvent;

// 방문자가 어디로 로그인했는지. 아이디는 smpark 계정에만 있다
export type VisitorLogin = { provider: 'smpark'; id: string } | { provider: 'google' | 'github' };

// 관리자가 보는 방 하나
export type ManagedRoom = {
  id: string;
  // 방문자를 부르는 번호("방문자 4821")
  number: number;
  login?: VisitorLogin;
  blocked: boolean;
  lastMessageAt: string;
  lastText: string;
  lastFrom: ChatSide;
  lastSeq: number;
  // 마지막으로 글을 보낼 때 보던 화면의 주소
  page: string;
  visitorReadSeq: number;
  managerReadSeq: number;
  // 답하지 않아도 된다고 표시한 자리
  doneSeq: number;
  unread: number;
};

export type ManagerState = {
  connection: Connection;
  // 방 목록을 한 번이라도 받았는지
  loaded: boolean;
  // 관리자가 아니다
  denied: boolean;
  // 최근에 말한 순서
  rooms: readonly ManagedRoom[];
  // 열어 둔 방의 대화
  thread?: {
    roomId: string;
    status: 'loading' | 'ready' | 'missing';
    messages: readonly ChatMessage[];
    hasOlder: boolean;
  };
};
