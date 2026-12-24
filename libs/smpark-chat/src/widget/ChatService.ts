import { createChat } from '../core/createChat';
import { watchPage } from '../core/watchPage';
import { messageSend, setMessage } from '../ui/messageSend';
import { resize } from '../ui/resize';

import { drawChatHTML } from './drawChatHTML';
import { drawNotice } from './drawNotice';
import { importManager } from './importManager';
import { createManagerLogin } from './managerLogin';
import { argCheck, errHandle, serverURL } from './options';
import { START, takeParam } from './pageParam';
import { replyMail } from './replyMail';
import { SocketReceive } from './SocketReceive';

import type { ChatManager, ManagerView } from '../manager/ChatManager';
import type { ChatDom } from './drawChatHTML';
import type { ManagerLogin } from './managerLogin';
import type { Content, Options, Position } from './options';

export type UserType = 'manager' | 'client';

export class ChatService {
  private readonly url: string;
  private readonly getToken: Options['getToken'];
  // 토큰을 받아다 줄 서버가 없는 사이트의 로그인
  private readonly login?: ManagerLogin;
  private readonly visitor: Pick<Options, 'account' | 'linkAccount' | 'signIn'>;
  private position: Position;
  private content: Content;
  private managerView: ManagerView;
  private token?: string;
  private Manager?: typeof ChatManager;
  private starting?: Promise<UserType>;
  // 붙여 달라고 했는지. 누구인지 묻는 동안 떼라고 할 수도 있다
  private wanted = false;
  private client?: ChatDom;
  private manager?: ChatManager;
  private cleanups: (() => void)[] = [];

  constructor(
    private readonly clientId: string,
    {
      url = serverURL,
      position = {},
      getToken,
      account,
      linkAccount,
      signIn,
      manager = {},
      ...content
    }: Options = {},
  ) {
    this.url = url;
    this.visitor = { account, linkAccount, signIn };
    this.login = getToken ? undefined : createManagerLogin(url, clientId);
    this.getToken = getToken ?? this.login?.getToken;
    this.position = position;
    this.managerView = manager;
    this.content = content;
  }

  /** 답하는 사람인지 묻는다. 맞으면 답하는 화면의 파일도 받아 둔다. 부르지 않아도 init이 부른다 */
  start(): Promise<UserType> {
    this.starting ??= this.checkUserType();
    return this.starting;
  }

  /** 화면에 단추를 단다. domId를 적지 않으면 문서의 끝에 붙는다 */
  async init(domId?: string) {
    if (this.wanted) return;
    try {
      argCheck(this.clientId, this.url);
      this.wanted = true;
      // 누구인지 모르면 묻는 창을 보여 준다. 방문자가 말을 걸지 못하는 것보다 낫다
      if (!this.login || this.login.isWanted()) await this.start().catch(errHandle);
      if (!this.wanted || this.cleanups.length > 0) return;
      if (this.Manager) this.drawManager(this.Manager, domId);
      else this.drawClient(domId);
      this.setPosition({});
    } catch (e) {
      errHandle(e);
    }
  }

  setPosition(position: Position) {
    this.position = { ...this.position, ...position };
    const { side = 'right', offset = 24 } = this.position;
    const layout = (this.client ?? this.manager?.dom)?.layout;
    if (!layout) return;
    layout.dataset.position = side;
    layout.style.setProperty('--_offset', `${offset}px`);
  }

  /** 묻는 창의 글과 그림을 바꾼다. 화면을 옮겨도 새로고침하지 않는 사이트에서 쓴다 */
  setContent(content: Content) {
    this.content = { ...this.content, ...content };
    const { client } = this;
    if (!client) return;
    drawNotice(client, this.content, (starter) => {
      setMessage(client.message, `${starter} `);
      client.message.focus();
    });
  }

  /** 답하는 화면의 자리와 열어 둘 방을 바꾼다 */
  setManager(view: ManagerView) {
    this.managerView = { ...this.managerView, ...view };
    this.manager?.setView(view);
  }

  /** 연결을 끊고 화면에서 뺀다. 나눈 대화는 남아, 다시 init 하면 이어진다 */
  logout() {
    this.wanted = false;
    this.cleanups.forEach((cleanup) => cleanup());
    this.cleanups = [];
    this.client = undefined;
    this.manager = undefined;
  }

  private async checkUserType(): Promise<UserType> {
    this.token = await this.getToken?.();
    if (!this.token) return 'client';
    this.Manager = (await importManager(this.url)).ChatManager;
    return 'manager';
  }

  private drawClient(domId?: string) {
    const chat = createChat({
      url: this.url,
      clientId: this.clientId,
      account: this.visitor.account,
      linkAccount: this.visitor.linkAccount,
    });
    const dom = drawChatHTML(domId);
    const { signIn } = this.visitor;
    this.client = dom;
    this.setContent({});
    messageSend(dom, chat.send);
    const receive = new SocketReceive(chat, dom, () => this.content.subtitle ?? '');
    receive.start();
    this.cleanups = [
      resize(dom.layout, 639, () => dom.section.classList.contains('smp_active')),
      () => receive.stop(),
      replyMail(dom, chat, {
        ...this.visitor,
        // 휴대폰에서는 창이 화면을 덮는다. 닫아야 로그인 화면이 보인다
        signIn:
          signIn &&
          (() => {
            dom.close.click();
            signIn();
          }),
      }),
      // 나눈 대화가 있으면 창을 열지 않아도 연결해 답이 왔는지 알린다
      watchPage(chat),
      () => dom.host.remove(),
    ];
    // 답이 왔다는 메일의 링크로 들어왔다
    if (takeParam(START) === 'open') dom.icon.click();
  }

  private drawManager(Manager: typeof ChatManager, domId?: string) {
    const manager = new Manager(
      { url: this.url, getToken: (rejected) => this.takeToken(rejected) },
      this.managerView,
      this.login && {
        login: () => void this.login?.start().catch(errHandle),
        logout: () => void this.logoutManager(domId),
      },
    );
    this.manager = manager;
    manager.init((domId && document.getElementById(domId)) || document.body);
    this.cleanups = [() => manager.logout()];
  }

  /** 누구인지 물으며 받은 토큰을 처음 한 번 쓰고, 기한이 끝나면 새로 받는다 */
  private async takeToken(rejected?: string) {
    const { token } = this;
    this.token = undefined;
    return token ?? this.getToken?.(rejected);
  }

  /** 답하는 사람의 로그인을 끝내고 묻는 창으로 돌아간다 */
  private async logoutManager(domId?: string) {
    await this.login?.logout().catch(errHandle);
    this.logout();
    this.Manager = undefined;
    this.starting = undefined;
    await this.init(domId);
  }
}
