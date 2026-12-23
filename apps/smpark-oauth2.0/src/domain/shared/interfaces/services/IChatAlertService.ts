export type AlertedRoom = { id: string; seq: number };
export type ChatAlert = {
  clientId: string;
  // 앱에 등록하지 않았어도 늘 답하는 사람
  managers: string[];
  rooms: Array<AlertedRoom & { number: number }>;
};

/** 채팅 서버(리소스 서버)에 있는, 답을 기다리는 대화 */
export interface IChatAlertService {
  // 채팅 서버의 주소를 정하지 않았으면 false. 알림을 끈다
  isEnabled(): boolean;
  findUnanswered(): Promise<ChatAlert[]>;
  // 알렸다고 적는다. 관리자가 볼 때까지 다시 나오지 않는다
  markSent(rooms: AlertedRoom[]): Promise<void>;
}
