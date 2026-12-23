import { CHECK, ICONS } from './iconPaths';

const SVG = 'http://www.w3.org/2000/svg';

export const createElement = <Tag extends keyof HTMLElementTagNameMap>(
  tag: Tag,
  className: string,
  attributes: Record<string, string> = {},
) => {
  const dom = document.createElement(tag);
  if (className) dom.className = className;
  Object.entries(attributes).forEach(([name, value]) => dom.setAttribute(name, value));
  return dom;
};

const createLine = (
  width: number,
  height: number,
  box: string,
  stroke: number,
  paths: string[],
) => {
  const svg = document.createElementNS(SVG, 'svg');
  const attributes = {
    width: String(width),
    height: String(height),
    viewBox: box,
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': String(stroke),
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    'aria-hidden': 'true',
  };
  Object.entries(attributes).forEach(([name, value]) => svg.setAttribute(name, value));
  paths.forEach((d) => {
    const path = document.createElementNS(SVG, 'path');
    path.setAttribute('d', d);
    svg.append(path);
  });
  return svg;
};

export const createIcon = (name: keyof typeof ICONS) => {
  const { size, stroke, paths } = ICONS[name];
  return createLine(size, size, '0 0 24 24', stroke, paths);
};

export const createCheck = (read: boolean) => {
  const { width, paths } = CHECK[read ? 'read' : 'sent'];
  const check = createLine(width, 12, `0 0 ${width} 12`, 1.9, paths);
  if (read) check.classList.add('smpChat__dialog__observe');
  return check;
};

/** 화면에는 보이지 않고 화면 읽기 프로그램만 읽는 글 */
export const createHiddenText = (text: string) => {
  const dom = createElement('span', 'smpChat__hidden');
  dom.textContent = text;
  return dom;
};

/** 달라졌을 때만 바꾼다. 같은 말을 다시 넣으면 화면 읽기 프로그램이 되풀이해 읽는다 */
export const setText = (dom: HTMLElement, text: string) => {
  if (dom.textContent !== text) dom.textContent = text;
};

export const scrollBottom = (dom: HTMLElement) => dom.scrollTo(0, dom.scrollHeight);

/** 손으로 만지는 기기인지. 자판의 Enter와 커서의 쓰임이 다르다 */
export const checkPlatform = () => window.matchMedia('(pointer: coarse)').matches;

/** 순서대로 놓는다. 이미 제자리에 있는 것은 건드리지 않아, 고르던 글자가 풀리거나 다시 읽히지 않는다 */
export const placeDoms = (parent: HTMLElement, doms: HTMLElement[]) => {
  const kept = new Set<Element>(doms);
  [...parent.children].filter((dom) => !kept.has(dom)).forEach((dom) => dom.remove());
  let next = parent.firstElementChild;
  doms.forEach((dom) => {
    if (dom === next) next = next.nextElementSibling;
    else parent.insertBefore(dom, next);
  });
};

/** 붙인 사이트의 CSS와 서로 섞이지 않게 울타리(Shadow DOM)를 치고, 그 안에만 드는 CSS를 넣는다 */
export const createLayout = (css: string[]) => {
  const host = createElement('div', 'smpChat');
  const root = host.attachShadow({ mode: 'open' });
  const layout = createElement('div', 'smpChat');
  // <style>을 끼워 넣지 않는다. 인라인 스타일을 막는 사이트(CSP)에서도 모양이 나온다
  const sheet = new CSSStyleSheet();
  sheet.replaceSync(css.join('\n'));
  root.adoptedStyleSheets = [sheet];
  root.append(layout);
  return { host, layout };
};

/** 입력 칸과 보내기 단추 */
export const createFooter = () => {
  const footer = createElement('form', 'smpChat__dialog__footer');
  const msgBox = createElement('div', 'smpChat__dialog__msgBox');
  const message = createElement('textarea', 'smpChat__dialog__msgTextArea', {
    rows: '1',
    placeholder: '메시지 쓰기',
    'aria-label': '메시지',
  });
  const send = createElement('button', 'smpChat__dialog__sendImg', {
    type: 'submit',
    'aria-label': '보내기',
  });
  send.disabled = true;
  send.append(createIcon('send'));
  msgBox.append(message, send);
  footer.append(msgBox);
  return { footer, message, send };
};

export const createChatView = () =>
  createElement('div', 'smpChat__dialog__chatView', {
    role: 'log',
    'aria-label': '대화',
    tabindex: '0',
  });
