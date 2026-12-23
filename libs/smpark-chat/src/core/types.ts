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
};

// 이 방의 주인임을 증명하는 토큰. 서버가 방을 만들 때 한 번만 준다
export type SavedRoom = { roomId: string; token: string };
