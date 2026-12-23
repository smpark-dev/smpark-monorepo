import { createChat } from '../core/createChat';
import { watchPage } from '../core/watchPage';

import { contentsHTML } from './contentsHTML';
import { drawChatHTML } from './drawChatHTML';
import { messageSend } from './messageSend';
import { argCheck, errHandle, serverURL } from './options';
import { resize } from './resize';
import { SocketReceive } from './SocketReceive';

import type { ChatDom } from './drawChatHTML';
import type { Content, Options, Position } from './options';

export class ChatService {
  private position: Position;
  private content: Content;
  private readonly url: string;
  private dom?: ChatDom;
  private cleanups: (() => void)[] = [];

  constructor(
    private readonly clientId: string,
    { url = serverURL, position = {}, ...content }: Options = {},
  ) {
    this.url = url;
    this.position = position;
    this.content = content;
  }

  /** 화면에 단추를 단다. domId를 적지 않으면 문서의 끝에 붙는다 */
  init(domId?: string) {
    if (this.dom) return;
    try {
      argCheck(this.clientId, this.url);
      const chat = createChat({ url: this.url, clientId: this.clientId });
      const dom = drawChatHTML(domId);
      this.dom = dom;
      this.setPosition(this.position);
      this.setContent({});

      messageSend(chat, dom);
      const receive = new SocketReceive(chat, dom, () => this.content.subtitle ?? '');
      receive.start();
      // 나눈 대화가 있으면 창을 열지 않아도 연결해 답이 왔는지 알린다
      this.cleanups = [resize(dom), () => receive.stop(), watchPage(chat)];
    } catch (e) {
      errHandle(e);
    }
  }

  setPosition(position: Position) {
    this.position = { ...this.position, ...position };
    const { side = 'right', offset = 24 } = this.position;
    if (!this.dom) return;
    this.dom.layout.dataset.position = side;
    this.dom.layout.style.setProperty('--_offset', `${offset}px`);
  }

  /** 글과 그림을 바꾼다. 화면을 옮겨도 새로고침하지 않는 사이트에서 쓴다 */
  setContent(content: Content) {
    this.content = { ...this.content, ...content };
    const { dom } = this;
    if (!dom) return;
    contentsHTML.drawNotice(dom, this.content, (starter) => {
      dom.message.value = `${starter} `;
      dom.message.dispatchEvent(new Event('input'));
      dom.message.focus();
    });
  }

  /** 연결을 끊고 화면에서 뺀다. 나눈 대화는 남아, 다시 init 하면 이어진다 */
  logout() {
    this.cleanups.forEach((cleanup) => cleanup());
    this.cleanups = [];
    this.dom?.host.remove();
    this.dom = undefined;
  }
}
