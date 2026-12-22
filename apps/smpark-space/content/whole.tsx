import { PictureQuiz, QuizCell, QuizSvg } from '@/features/picture-quiz';
import { layoutMap } from '@content/map-layout';
import { LINE, layoutPart, widthOf } from '@content/part-size';
import { Area, Arrow, Label, Name } from '@content/picture';

import type { IMap } from '@content/map-layout';
import type { IPart } from '@content/part-size';

export type { IMap };

// 장 전체를 한 장에 모은 큰 그림. 내용만 적으면 칸 크기와 줄바꿈은 여기서 맞춘다.
// 실제로 이어지는 단계에만 next를 적어 화살표로 잇고, 관계가 약한 내용은 apart에 따로 둔다.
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
  // 갈라지거나 되돌아가지 않고 차례로만 이어지는 이야기
  stages?: IStage[];
  // 갈림길, 되돌아가는 길, 합쳐지는 길이 있는 이야기
  map?: IMap;
  apart?: IStage[];
}

// 그림은 두 벌로 배치한다. 좁은 그림을 넓은 화면에서 늘리기만 하면 글자만 커지고 칸은 그대로 좁다.
const NARROW = 360;
const WIDE = 600;
// 묶음 테두리와 칸 사이의 여백
const INSET = 10;

const PartBox = ({
  id,
  part,
  x,
  y,
  w,
  h,
}: {
  // 두 벌의 그림에서 같은 칸을 가리키는 이름. 화면 폭이 바뀌어도 채운 빈칸이 남는다
  id: string;
  part: IPart;
  x: number;
  y: number;
  w: number;
  h: number;
}) => {
  const cx = x + w / 2;
  const { title, tag, text } = layoutPart(part, w);
  const top =
    y + 21 + (part.ask ? (h - 14 - (title.length + tag.length + text.length) * LINE) / 2 : 0);
  const lineY = (n: number) => top + n * LINE;
  const paint = {
    fill: 'rgb(var(--c-surface-2))',
    stroke:
      part.tone && part.tone !== 'plain' ? `rgb(var(--c-${part.tone}))` : 'rgb(var(--c-border))',
    strokeWidth: 1.4,
  };
  return (
    <g>
      {part.ask ? (
        <polygon
          points={`${x},${y + h / 2} ${x + 12},${y} ${x + w - 12},${y} ${x + w},${y + h / 2} ${x + w - 12},${y + h} ${x + 12},${y + h}`}
          {...paint}
          stroke='rgb(var(--c-muted))'
        />
      ) : (
        <rect x={x} y={y} width={w} height={h} rx={9} {...paint} />
      )}
      {title.map((line, n) => (
        <Label key={`t${line}`} x={cx} y={lineY(n)} tone='text' size={14} bold>
          {line}
        </Label>
      ))}
      {text.map((line, n) => (
        <Label key={`d${line}`} x={cx} y={lineY(title.length + tag.length + n)}>
          {line}
        </Label>
      ))}
      {part.tag && (
        <QuizCell
          id={id}
          answer={part.tag}
          title={part.title}
          cell={{ x, y, w, h }}
          slot={{
            x: x + 16,
            y: lineY(title.length) - 13,
            w: w - 32,
            h: tag.length * LINE - 1,
          }}
        >
          {tag.map((line, n) => (
            <Name key={`n${line}`} x={cx} y={lineY(title.length + n)}>
              {line}
            </Name>
          ))}
        </QuizCell>
      )}
    </g>
  );
};

interface IRowProps {
  id: string;
  parts: IPart[];
  chain?: boolean;
  x: number;
  y: number;
  width: number;
}

const Row = ({ id, parts, chain, x: left, y, width }: IRowProps) => {
  const { gap, w, h } = layoutRow(parts, width, chain);
  return (
    <g>
      {parts.map((part, i) => {
        const x = left + i * (w + gap);
        return (
          <g key={part.title + (part.tag ?? '')}>
            <PartBox id={`${id}-${i}`} part={part} x={x} y={y} w={w} h={h} />
            {chain && i > 0 && (
              <Arrow from={[x - gap + 3, y + h / 2]} to={[x - 3, y + h / 2]} tone='accent' />
            )}
          </g>
        );
      })}
    </g>
  );
};

const layoutRow = (parts: IPart[], width: number, chain?: boolean) => {
  const gap = chain ? 20 : 8;
  const w = (width - gap * (parts.length - 1)) / parts.length;
  return { gap, w, h: Math.max(...parts.map((part) => layoutPart(part, w).h)) };
};

// 높이들을 위에서부터 쌓았을 때 각각이 시작하는 자리
const stack = (start: number, heights: number[]) =>
  heights.map((_, i) => heights.slice(0, i).reduce((sum, h) => sum + h, start));

const HEAD = 34;
// width는 묶음 테두리의 폭
const stageHeight = ({ rows }: IStage, width: number) =>
  HEAD +
  rows.reduce((sum, row) => sum + layoutRow(row.parts, width - INSET * 2, row.chain).h + 8, 0) +
  4;

const fromText = (from: number[]) => `${from.join('·')}단계에서`;
const fromWidth = (from: number[]) => widthOf(fromText(from), 13) + 20;

interface IStageProps {
  stage: IStage;
  no?: number;
  x: number;
  y: number;
  w: number;
  // 나란히 놓은 옆 묶음과 높이를 맞출 때 적는다
  h?: number;
  apart?: boolean;
}

const Stage = ({ stage, no, x, y, w, h = stageHeight(stage, w), apart = false }: IStageProps) => {
  const inner = w - INSET * 2;
  const rowsY = stack(
    y + HEAD,
    stage.rows.map((row) => layoutRow(row.parts, inner, row.chain).h + 8),
  );
  const right = x + w - 12;
  return (
    <g>
      <Area x={x} y={y} w={w} h={h} tone={apart ? 'plain' : 'link'} dashed={apart} />
      <Label x={x + INSET + 2} y={y + 23} tone='text' size={15} bold anchor='start'>
        {no ? `${no}. ${stage.title}` : stage.title}
      </Label>
      {stage.from && (
        <g>
          <rect
            x={right - fromWidth(stage.from)}
            y={y - 10}
            width={fromWidth(stage.from)}
            height={20}
            rx={10}
            fill='rgb(var(--c-surface))'
            stroke='rgb(var(--c-accent))'
            strokeWidth={1.2}
          />
          <Label x={right - fromWidth(stage.from) / 2} y={y + 5} tone='accent' bold>
            {fromText(stage.from)}
          </Label>
        </g>
      )}
      {stage.rows.map((row, i) => (
        <Row
          key={row.parts[0].title}
          id={`${stage.title}-${i}`}
          parts={row.parts}
          chain={row.chain}
          x={x + INSET}
          y={rowsY[i]}
          width={inner}
        />
      ))}
    </g>
  );
};

// 반쪽 폭에 담아도 좁은 그림보다 줄이 더 꺾이거나 글자가 칸을 넘지 않는지
const fitsIn = (stage: IStage, width: number) =>
  stageHeight(stage, width) <= stageHeight(stage, NARROW - 8) &&
  stage.rows.every(({ parts, chain }) => {
    const { w } = layoutRow(parts, width - INSET * 2, chain);
    return parts.every((part) => {
      const { title, tag, text } = layoutPart(part, w);
      return (
        title.every((line) => widthOf(line, 14) <= w - 12) &&
        [...tag, ...text].every((line) => widthOf(line, 13) <= w - 12)
      );
    });
  });

// 따로 둔 묶음은 넓은 그림에서 반쪽에 담기는 것끼리 나란히 놓고, 나머지는 한 줄을 다 쓴다
const layoutApart = (apart: IStage[], start: number, width: number) => {
  const gap = 12;
  const half = (width - 8 - gap) / 2;
  const small = width >= WIDE ? apart.filter((stage) => fitsIn(stage, half)) : [];
  // 짝이 없는 마지막 하나는 한 줄을 다 쓴다
  const paired = small.slice(0, small.length - (small.length % 2));
  const lines = apart
    .flatMap((stage) => {
      const at = paired.indexOf(stage);
      if (at < 0) return [[stage]];
      return at % 2 === 0 ? [[stage, paired[at + 1]]] : [];
    })
    .map((stages) => {
      const w = stages.length > 1 ? half : width - 8;
      return { stages, w, h: Math.max(...stages.map((stage) => stageHeight(stage, w))) };
    });
  const linesY = stack(
    start,
    lines.map((line) => line.h + 18),
  );
  return {
    boxes: lines.flatMap(({ stages, w, h }, n) =>
      stages.map((stage, i) => ({ stage, x: 4 + i * (w + gap), y: linesY[n], w, h })),
    ),
    end: lines.reduce((sum, line) => sum + line.h + 18, start),
  };
};

const describe = (stage: IStage) =>
  `${stage.from ? `${fromText(stage.from)} ` : ''}${stage.title}: ${stage.rows
    .flatMap((row) => row.parts)
    .map((part) => [part.title, part.tag, part.text].filter(Boolean).join(', '))
    .join(' / ')}`;

// 칸과 칸을 잇는 길. 선 위의 글자는 뒤의 선이 비치지 않게 바탕색 테두리를 두른다.
const MapView = ({ map, width }: { map: IMap; width: number }) => {
  const { groups, nodes, edges } = layoutMap(map, width);
  const halo = {
    stroke: 'rgb(var(--c-surface))',
    strokeWidth: 5,
    strokeLinejoin: 'round' as const,
    style: { paintOrder: 'stroke' as const },
  };
  return (
    <g>
      {groups.map((group) => (
        <Area
          key={group.title}
          x={group.x}
          y={group.y}
          w={group.w}
          h={group.h}
          tone={group.apart ? 'plain' : 'link'}
          dashed={group.apart}
        />
      ))}
      {edges.map(({ key, path, tip, back }) => (
        <g
          key={key}
          fill='none'
          stroke={`rgb(var(--c-${back ? 'link' : 'accent'}))`}
          strokeWidth={1.8}
          strokeLinecap='round'
          strokeLinejoin='round'
        >
          <path d={path} strokeDasharray={back ? '5 5' : undefined} />
          <polyline points={tip} />
        </g>
      ))}
      {nodes.map(({ part, ...box }) => (
        <PartBox key={part.id} id={part.id} part={part} {...box} />
      ))}
      <g {...halo}>
        {groups.map((group) => (
          <Label
            key={group.title}
            x={group.titleX}
            y={group.y + 23}
            tone='text'
            size={15}
            bold
            anchor='start'
          >
            {group.title}
          </Label>
        ))}
        {edges.map(
          ({ key, label, back }) =>
            label && (
              <Label key={key} x={label.x} y={label.y} tone={back ? 'link' : 'accent'} bold>
                {label.text}
              </Label>
            ),
        )}
      </g>
    </g>
  );
};

const describeMap = ({ groups, edges }: IMap) => {
  const parts = groups.flatMap((group) => group.rows.flat()).filter((part) => part !== null);
  const nameOf = (id: string) => parts.find((part) => part.id === id)?.title ?? id;
  return [
    ...parts.map((part) => [part.title, part.tag, part.text].filter(Boolean).join(', ')),
    ...edges.map(
      (edge) =>
        `${nameOf(edge.from)}에서 ${edge.label ? `(${edge.label}) ` : ''}${nameOf(edge.to)}(으)로`,
    ),
  ].join('. ');
};

// 빈칸이 될 칸들. id는 그림을 그릴 때 PartBox에 주는 것과 같아야 한다
const blanksOf = (stages: IStage[], map?: IMap) =>
  [
    ...(map?.groups.flatMap((group) => group.rows.flat()) ?? []).map((part) => ({
      id: part?.id ?? '',
      part,
    })),
    ...stages.flatMap((stage) =>
      stage.rows.flatMap((row, i) =>
        row.parts.map((part, n) => ({ id: `${stage.title}-${i}-${n}`, part })),
      ),
    ),
  ].flatMap(({ id, part }) => (part?.tag ? [{ id, answer: part.tag }] : []));

interface IWholeSvgProps extends Required<Pick<IWholeProps, 'stages' | 'apart'>> {
  map?: IMap;
  width: number;
  className: string;
}

const WholeSvg = ({ stages, map, apart, width, className }: IWholeSvgProps) => {
  const stageW = width - 8;
  const heights = stages.map((stage) => stageHeight(stage, stageW) + (stage.next ? 44 : 14));
  const mapEnd = map ? layoutMap(map, width).height : 4;
  const stagesEnd = mapEnd + heights.reduce((sum, h) => sum + h, 0);
  const stagesY = stack(4, heights);
  const { boxes, end } = layoutApart(apart, stagesEnd + (apart.length > 0 ? 36 : 0), width);

  return (
    <QuizSvg
      viewBox={`0 0 ${width} ${end}`}
      label={[...(map ? [describeMap(map)] : []), ...[...stages, ...apart].map(describe)].join(
        '. ',
      )}
      className={className}
    >
      {map && <MapView map={map} width={width} />}
      {stages.map((stage, i) => {
        const at = stagesY[i];
        const bottom = at + stageHeight(stage, stageW);
        return (
          <g key={stage.title}>
            <Stage
              stage={stage}
              no={stages.length > 1 ? i + 1 : undefined}
              x={4}
              y={at}
              w={stageW}
            />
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
        <Label x={14} y={stagesEnd + 16} bold anchor='start'>
          {apart.some((stage) => stage.from)
            ? '딸린 이야기 (이름표는 이어지는 단계)'
            : '순서와 상관없이 따로 알아 둘 것'}
        </Label>
      )}
      {boxes.map(({ stage, ...box }) => (
        <Stage key={stage.title} stage={stage} {...box} apart />
      ))}
    </QuizSvg>
  );
};

export const Whole = ({ stages = [], map, apart = [] }: IWholeProps) => {
  const picture = { stages, map, apart };
  return (
    <figure className='my-8 rounded-xl border border-border p-4 max-sm:p-2'>
      <PictureQuiz blanks={blanksOf([...stages, ...apart], map)}>
        <WholeSvg {...picture} width={NARROW} className='mx-auto block w-full max-w-md md:hidden' />
        <WholeSvg {...picture} width={WIDE} className='block w-full max-md:hidden' />
      </PictureQuiz>
      <figcaption className='mt-3 text-center text-sm leading-6 text-muted break-keep'>
        {map?.edges.some((edge) => edge.back) && '파란 점선은 되돌아가는 길입니다. '}
        실제로 이어지는 것만 화살표로 이었습니다. 종이에 따라 그려 본 다음, 빈칸 채우기로 이름을
        떠올려 보세요.
      </figcaption>
    </figure>
  );
};
