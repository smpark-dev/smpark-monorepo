import { CHECK, ICONS } from '../styles/iconPaths';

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

export const scrollBottom = (dom: HTMLElement) => dom.scrollTo(0, dom.scrollHeight);
