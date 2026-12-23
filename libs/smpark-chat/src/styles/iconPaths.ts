/** 그림 단추의 선. 방문자 채팅창과 관리자 화면이 같은 그림을 쓴다 */
export const ICONS = {
  chat: { size: 20, stroke: 2, paths: ['M4 5h16v11H10l-4.5 4v-4H4z'] },
  close: { size: 20, stroke: 2, paths: ['M6 6l12 12M18 6L6 18'] },
  back: { size: 22, stroke: 2, paths: ['M15 5l-7 7 7 7'] },
  send: { size: 18, stroke: 2.4, paths: ['M12 19V5M6 11l6-6 6 6'] },
};

/** 보냄은 체크 하나, 읽음은 둘. 색만으로 가르지 않게 모양도 다르다 */
export const CHECK = {
  sent: { width: 13, paths: ['M1.5 6.5L5 10l6.5-8'] },
  read: { width: 19, paths: ['M1.5 6.5L5 10l6.5-8', 'M9 9l1.2 1L17 2'] },
};
