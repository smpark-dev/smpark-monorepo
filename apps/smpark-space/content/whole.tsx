import { Area, Arrow, Label, Name } from '@content/picture';

// 장 전체를 한 장에 모은 큰 그림. 내용만 적으면 칸 크기와 줄바꿈은 여기서 맞춘다.
// 실제로 이어지는 단계에만 next를 적어 화살표로 잇고, 관계가 약한 내용은 apart에 따로 둔다.
type Tone = 'plain' | 'link' | 'accent';

export interface IPart {
  // 비유 속 이름이나 짧은 말
  title: string;
  // 실제 기술 이름(나중에 빈칸 채우기로 가릴 글자)
  tag?: string;
  text?: string;
  tone?: Tone;
}

export interface IStage {
  title: string;
  // 한 줄에 나란히 놓을 칸들
  rows: { parts: IPart[]; chain?: boolean }[];
  // 다음 단계로 이어지는 이유. 없으면 잇지 않는다
  next?: string;
  // 따로 둔 칸이 본 흐름의 몇 단계에 딸린 이야기인지. 관계가 없으면 적지 않는다
  from?: number[];
}

interface IWholeProps {
  stages: IStage[];
  apart?: IStage[];
}

const WIDTH = 360;
const INNER_X = 14;
const INNER_W = WIDTH - INNER_X * 2;
const LINE = 18;

// 글자 폭을 어림해 줄을 나눈다. 서버에서 그리므로 실제 폭을 잴 수 없다.
const widthOf = (text: string, size: number) =>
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

const layoutPart = (part: IPart, w: number) => {
  const max = w - 12;
  const title = wrap(part.title, max, 14);
  const tag = wrap(part.tag, max, 13);
  const text = wrap(part.text, max, 13);
  return { title, tag, text, h: (title.length + tag.length + text.length) * LINE + 14 };
};

const Row = ({ parts, chain, y }: { parts: IPart[]; chain?: boolean; y: number }) => {
  const { gap, w, cells, h } = layoutRow(parts, chain);
  return (
    <g>
      {parts.map((part, i) => {
        const x = INNER_X + i * (w + gap);
        const cx = x + w / 2;
        const { title, tag, text } = cells[i];
        const lineY = (n: number) => y + 21 + n * LINE;
        return (
          <g key={part.title + (part.tag ?? '')}>
            <rect
              x={x}
              y={y}
              width={w}
              height={h}
              rx={9}
              fill='rgb(var(--c-surface-2))'
              stroke={
                part.tone && part.tone !== 'plain'
                  ? `rgb(var(--c-${part.tone}))`
                  : 'rgb(var(--c-border))'
              }
              strokeWidth={1.4}
            />
            {title.map((line, n) => (
              <Label key={`t${line}`} x={cx} y={lineY(n)} tone='text' size={14} bold>
                {line}
              </Label>
            ))}
            {tag.map((line, n) => (
              <Name key={`n${line}`} x={cx} y={lineY(title.length + n)}>
                {line}
              </Name>
            ))}
            {text.map((line, n) => (
              <Label key={`d${line}`} x={cx} y={lineY(title.length + tag.length + n)}>
                {line}
              </Label>
            ))}
            {chain && i > 0 && (
              <Arrow from={[x - gap + 3, y + h / 2]} to={[x - 3, y + h / 2]} tone='accent' />
            )}
          </g>
        );
      })}
    </g>
  );
};

const layoutRow = (parts: IPart[], chain?: boolean) => {
  const gap = chain ? 20 : 8;
  const w = (INNER_W - gap * (parts.length - 1)) / parts.length;
  const cells = parts.map((part) => layoutPart(part, w));
  return { gap, w, cells, h: Math.max(...cells.map((cell) => cell.h)) };
};

// 높이들을 위에서부터 쌓았을 때 각각이 시작하는 자리
const stack = (start: number, heights: number[]) =>
  heights.map((_, i) => heights.slice(0, i).reduce((sum, h) => sum + h, start));

const HEAD = 34;
const stageHeight = ({ rows }: IStage) =>
  HEAD + rows.reduce((sum, row) => sum + layoutRow(row.parts, row.chain).h + 8, 0) + 4;

const fromText = (from: number[]) => `${from.join('·')}단계에서`;
const fromWidth = (from: number[]) => widthOf(fromText(from), 13) + 20;

const Stage = ({
  stage,
  no,
  y,
  apart = false,
}: {
  stage: IStage;
  no?: number;
  y: number;
  apart?: boolean;
}) => {
  const rowsY = stack(
    y + HEAD,
    stage.rows.map((row) => layoutRow(row.parts, row.chain).h + 8),
  );
  return (
    <g>
      <Area
        x={4}
        y={y}
        w={WIDTH - 8}
        h={stageHeight(stage)}
        tone={apart ? 'plain' : 'link'}
        dashed={apart}
      />
      <Label x={INNER_X + 2} y={y + 23} tone='text' size={15} bold anchor='start'>
        {no ? `${no}. ${stage.title}` : stage.title}
      </Label>
      {stage.from && (
        <g>
          <rect
            x={WIDTH - 16 - fromWidth(stage.from)}
            y={y - 10}
            width={fromWidth(stage.from)}
            height={20}
            rx={10}
            fill='rgb(var(--c-surface))'
            stroke='rgb(var(--c-accent))'
            strokeWidth={1.2}
          />
          <Label x={WIDTH - 16 - fromWidth(stage.from) / 2} y={y + 5} tone='accent' bold>
            {fromText(stage.from)}
          </Label>
        </g>
      )}
      {stage.rows.map((row, i) => (
        <Row key={row.parts[0].title} parts={row.parts} chain={row.chain} y={rowsY[i]} />
      ))}
    </g>
  );
};

const describe = (stage: IStage) =>
  `${stage.from ? `${fromText(stage.from)} ` : ''}${stage.title}: ${stage.rows
    .flatMap((row) => row.parts)
    .map((part) => [part.title, part.tag, part.text].filter(Boolean).join(', '))
    .join(' / ')}`;

export const Whole = ({ stages, apart = [] }: IWholeProps) => {
  const heights = stages.map((stage) => stageHeight(stage) + (stage.next ? 44 : 14));
  const stagesEnd = 4 + heights.reduce((sum, h) => sum + h, 0);
  const apartHeights = apart.map((stage) => stageHeight(stage) + 18);
  const apartStart = stagesEnd + (apart.length > 0 ? 36 : 0);
  const total = apartStart + apartHeights.reduce((sum, h) => sum + h, 0);
  const stagesY = stack(4, heights);
  const apartY = stack(apartStart, apartHeights);

  return (
    <figure className='my-8 rounded-xl border border-border p-4 max-sm:p-2'>
      <svg
        viewBox={`0 0 ${WIDTH} ${total}`}
        role='img'
        aria-label={[...stages, ...apart].map(describe).join('. ')}
        className='mx-auto block w-full max-w-[560px]'
      >
        {stages.map((stage, i) => {
          const at = stagesY[i];
          const bottom = at + stageHeight(stage);
          return (
            <g key={stage.title}>
              <Stage stage={stage} no={stages.length > 1 ? i + 1 : undefined} y={at} />
              {stage.next && (
                <>
                  <Arrow from={[36, bottom + 6]} to={[36, bottom + 38]} tone='accent' />
                  <Label x={50} y={bottom + 27} tone='accent' bold anchor='start'>
                    {stage.next}
                  </Label>
                </>
              )}
            </g>
          );
        })}
        {apart.length > 0 && (
          <Label x={INNER_X} y={stagesEnd + 16} bold anchor='start'>
            {apart.some((stage) => stage.from)
              ? '딸린 이야기 (이름표는 이어지는 단계)'
              : '순서와 상관없이 따로 알아 둘 것'}
          </Label>
        )}
        {apart.map((stage, i) => (
          <Stage key={stage.title} stage={stage} y={apartY[i]} apart />
        ))}
      </svg>
      <figcaption className='mt-3 text-center text-sm leading-6 text-muted break-keep'>
        실제로 이어지는 것만 화살표로 이었습니다. 종이에 따라 그려 본 다음, 파란 이름을 가리고
        떠올려 보세요.
      </figcaption>
    </figure>
  );
};
