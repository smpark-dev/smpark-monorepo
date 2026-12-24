import type { ManagerView } from '../manager/ChatManager';

export type Position = {
  side?: 'right' | 'left';
  /** 화면 끝에서 떨어진 거리(px) */
  offset?: number;
};

/** 붙이는 사이트가 정하는 글과 그림 */
export type Content = {
  title?: string;
  /** 이름 아래 한 줄(예: 보통 하루 안에 답해요) */
  subtitle?: string;
  /** 아직 한마디도 하지 않았을 때 보이는 인사 */
  greeting?: string;
  description?: string;
  /** 프로필 그림의 주소 */
  avatar?: string;
  /** 첫 인사 화면의 그림 주소 */
  picture?: string;
  /** 누르면 입력 칸에 들어가는 시작 문구 */
  starters?: string[];
  /** 단추의 글자 */
  label?: string;
};

export type Options = Content & {
  position?: Position;
  /** 채팅 서버의 주소. 적지 않으면 이 파일을 내려 준 서버를 쓴다 */
  url?: string;
  /**
   * 답하는 사람의 토큰을 받아 온다. 답하는 사람이 아니면 undefined를 준다.
   * 적으면 붙이기 전에 한 번 불러, 묻는 창과 답하는 화면 가운데 하나를 고른다.
   * 적지 않으면 주소 뒤에 ?smpchat=login 을 붙여 들어와 smpark로 로그인한다
   */
  getToken?: (rejected?: string) => Promise<string | undefined>;
  manager?: ManagerView;
  /**
   * 사이트에 로그인한 방문자의 번호(예: google:123). 대화를 계정마다 따로 기억해, 한 브라우저에서 계정을 바꿔도
   * 앞 사람의 대화가 보이지 않게 한다. 화면에 보일 대화를 고를 뿐, 누구인지 증명하지는 않는다
   */
  account?: string;
  /**
   * 사이트에 로그인한 방문자의 대화를 그 계정과 잇는다. 이으면 답이 왔을 때 로그인한 이메일로 알린다.
   * 사이트의 서버가 방의 토큰과 access 토큰으로 채팅 서버의 PUT /chat/room/account를 부르고, 이었으면 true를 준다
   */
  linkAccount?: (roomToken: string) => Promise<boolean>;
  /** 로그인하지 않은 방문자에게 "로그인하면 메일로 알려 드려요"를 보여 주고, 누르면 부른다 */
  signIn?: () => void;
};

// 이 파일을 내려 준 서버가 곧 채팅 서버다. 붙이는 사람이 주소를 두 번 적지 않아도 된다.
// currentScript는 파일이 처음 실행되는 동안에만 알 수 있어, 그때 적어 둔다
const { currentScript } = document;
export const serverURL =
  currentScript instanceof HTMLScriptElement && currentScript.src
    ? new URL('../..', currentScript.src).href
    : '';

export class SmpChatError extends Error {
  name = 'SmpChatError';
}

/** 잘못 붙였을 때 사이트를 멈추지 않고, 무엇이 틀렸는지만 개발자 도구에 남긴다 */
export const errHandle = (error: unknown) => console.error('[smpchat]', error);

export const argCheck = (clientId: unknown, url: unknown) => {
  if (!clientId || typeof clientId !== 'string') {
    throw new SmpChatError('clientId가 유효하지 않습니다.');
  }
  if (!url || typeof url !== 'string' || !/^https?:\/\//.test(url)) {
    throw new SmpChatError('채팅 서버의 주소(url)가 유효하지 않습니다.');
  }
};

/** <script>에 적은 data-* 를 읽는다. 시작 문구는 | 로 나눈다 */
export const readDataset = ({ side, offset, starters, ...content }: DOMStringMap): Options => ({
  ...content,
  starters: starters
    ?.split('|')
    .map((starter) => starter.trim())
    .filter(Boolean),
  position: {
    side: side === 'left' ? 'left' : 'right',
    offset: offset && Number(offset) >= 0 ? Number(offset) : undefined,
  },
});
