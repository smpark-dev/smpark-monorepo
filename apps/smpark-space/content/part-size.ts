// 전체 그림의 칸 하나가 얼마나 높아야 하는지 계산한다.
export const LINE = 18;

export type Tone = 'plain' | 'link' | 'accent';

export interface IPart {
  // 비유 속 이름이나 짧은 말
  title: string;
  // 실제 기술 이름(나중에 빈칸 채우기로 가릴 글자)
  tag?: string;
  text?: string;
  tone?: Tone;
  // 갈림길의 물음이면 여섯모로 그린다
  ask?: boolean;
}

// 글자 폭을 어림해 줄을 나눈다. 서버에서 그리므로 실제 폭을 잴 수 없다.
export const widthOf = (text: string, size: number) =>
  [...text].reduce((sum, ch) => {
    if (/[가-힣ㄱ-ㅎ→“”…]/.test(ch)) return sum + size * 0.95;
    if (/[A-Z@%&_]/.test(ch)) return sum + size * 0.72;
    return sum + size * (ch === ' ' ? 0.28 : 0.6);
  }, 0);

const wrap = (text: string | undefined, max: number, size: number) => {
  if (!text) return [];
  return text.split(' ').reduce<string[]>((lines, word) => {
    const last = lines.at(-1);
    if (last !== undefined && widthOf(`${last} ${word}`, size) <= max) {
      return [...lines.slice(0, -1), `${last} ${word}`];
    }
    return [...lines, word];
  }, []);
};

export const layoutPart = (part: IPart, w: number) => {
  const max = w - 12;
  const title = wrap(part.title, max, 14);
  const tag = wrap(part.tag, max, 13);
  const text = wrap(part.text, max, 13);
  return { title, tag, text, h: (title.length + tag.length + text.length) * LINE + 14 };
};
