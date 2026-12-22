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

const WIDTH = 360;
const INNER_X = 14;
const INNER_W = WIDTH - INNER_X * 2;

const PartBox = ({
  part,
  x,
  y,
  w,
  h,
}: {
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

const Row = ({ parts, chain, y }: { parts: IPart[]; chain?: boolean; y: number }) => {
  const { gap, w, h } = layoutRow(parts, chain);
  return (
    <g>
      {parts.map((part, i) => {
        const x = INNER_X + i * (w + gap);
        return (
          <g key={part.title + (part.tag ?? '')}>
            <PartBox part={part} x={x} y={y} w={w} h={h} />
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

// 칸과 칸을 잇는 길. 선 위의 글자는 뒤의 선이 비치지 않게 바탕색 테두리를 두른다.
const MapView = ({ map }: { map: IMap }) => {
  const { groups, nodes, edges } = layoutMap(map);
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
        <PartBox key={part.id} part={part} {...box} />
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

// 빈칸 채우기의 보기가 될 이름들(칸 수만큼)
const namesOf = (stages: IStage[], map?: IMap) =>
  [
    ...(map?.groups.flatMap((group) => group.rows.flat()) ?? []),
    ...stages.flatMap((stage) => stage.rows.flatMap((row) => row.parts)),
  ].flatMap((part) => part?.tag ?? []);

export const Whole = ({ stages = [], map, apart = [] }: IWholeProps) => {
  const heights = stages.map((stage) => stageHeight(stage) + (stage.next ? 44 : 14));
  const stagesEnd = (map ? layoutMap(map).height : 4) + heights.reduce((sum, h) => sum + h, 0);
  const apartHeights = apart.map((stage) => stageHeight(stage) + 18);
  const apartStart = stagesEnd + (apart.length > 0 ? 36 : 0);
  const total = apartStart + apartHeights.reduce((sum, h) => sum + h, 0);
  const stagesY = stack(4, heights);
  const apartY = stack(apartStart, apartHeights);

  return (
    <figure className='my-8 rounded-xl border border-border p-4 max-sm:p-2'>
      <PictureQuiz names={namesOf([...stages, ...apart], map)}>
        <QuizSvg
          viewBox={`0 0 ${WIDTH} ${total}`}
          label={[...(map ? [describeMap(map)] : []), ...[...stages, ...apart].map(describe)].join(
            '. ',
          )}
          className='mx-auto block w-full max-w-[560px]'
        >
          {map && <MapView map={map} />}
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
        </QuizSvg>
      </PictureQuiz>
      <figcaption className='mt-3 text-center text-sm leading-6 text-muted break-keep'>
        {map?.edges.some((edge) => edge.back) && '파란 점선은 되돌아가는 길입니다. '}
        실제로 이어지는 것만 화살표로 이었습니다. 종이에 따라 그려 본 다음, 빈칸 채우기로 이름을
        떠올려 보세요.
      </figcaption>
    </figure>
  );
};
