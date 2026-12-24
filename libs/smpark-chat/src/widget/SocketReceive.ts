import { DialogView } from '../ui/DialogView';
import { setText } from '../ui/dom';
import { drawAlarm } from '../ui/drawAlarm';
import { watchDisconnect } from '../ui/watchDisconnect';

import type { ChatDom } from './drawChatHTML';
import type { Chat } from '../core/createChat';
import type { ChatState } from '../core/types';

/** 서버에서 온 소식을 방문자의 창에 그린다. 연결과 저장은 core가 한다 */
export class SocketReceive {
  private readonly cleanups: (() => void)[] = [];

  constructor(
    private readonly chat: Chat,
    private readonly dom: ChatDom,
    private readonly getSubtitle: () => string,
  ) {}

  start() {
    const { chat, dom } = this;
    const dialog = new DialogView(dom.chatView, 'visitor', chat);
    const disconnect = watchDisconnect((disconnected) => {
      setText(dom.connectState, disconnected ? '다시 연결하고 있어요' : this.getSubtitle());
    });
    const draw = () => {
      const state = chat.getState();
      const { messages, managerReadSeq: otherReadSeq, hasOlder, unread } = state;
      disconnect.connect(state.connection);
      dom.notice.hidden = messages.length > 0;
      dom.chatView.hidden = messages.length === 0;
      dialog.message({ messages, otherReadSeq, hasOlder });
      this.error(state);
      this.observe();
      // 닫아 둔 동안 온 답의 수
      drawAlarm.icon(dom.alarm, unread, `, 안 읽은 답 ${unread}개`);
    };
    const observe = () => this.observe();
    const active = new MutationObserver(observe);
    active.observe(dom.section, { attributeFilter: ['class'] });
    document.addEventListener('visibilitychange', observe);

    this.cleanups.push(
      chat.subscribe(draw),
      () => disconnect.stop(),
      () => dialog.stop(),
      () => active.disconnect(),
      () => document.removeEventListener('visibilitychange', observe),
    );
    draw();
  }

  stop() {
    this.cleanups.forEach((cleanup) => cleanup());
  }

  /** 창을 열어 화면으로 보고 있을 때만 읽었다고 알린다 */
  private observe() {
    const { unread, connection } = this.chat.getState();
    const active = this.dom.section.classList.contains('smp_active');
    if (!active || unread === 0 || connection !== 'online') return;
    if (document.visibilityState === 'visible') this.chat.markRead();
  }

  private error({ blocked }: ChatState) {
    if (this.dom.footer.hidden === blocked) return;
    this.dom.footer.hidden = blocked;
    this.dom.blocked.hidden = !blocked;
    this.dom.blocked.textContent = blocked ? '이 대화에는 더 보낼 수 없어요.' : '';
  }
}
