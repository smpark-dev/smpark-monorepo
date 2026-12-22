import type { ReactNode } from 'react';

// 장 전체를 한눈에 보여 주는 그림의 공통 부품.
// 폭 360 기준으로 그려서 휴대폰에서도 글자가 읽힌다. 색은 테마 변수를 써서 다크·라이트 모두 맞는다.
const COLOR = {
  text: 'rgb(var(--c-text))',
  muted: 'rgb(var(--c-muted))',
  line: 'rgb(var(--c-border))',
  surface: 'rgb(var(--c-surface))',
  surface2: 'rgb(var(--c-surface-2))',
  link: 'rgb(var(--c-link))',
  accent: 'rgb(var(--c-accent))',
};

type Tone = 'plain' | 'link' | 'accent';
const toneColor = (tone: Tone) => (tone === 'plain' ? COLOR.muted : COLOR[tone]);

interface IPictureProps {
  height: number;
  // 그림을 말로 설명한 문장(화면 읽기 프로그램용)
  label: string;
  // 그림 아래 한 줄 설명
  caption: string;
  children: ReactNode;
}

export const Picture = ({ height, label, caption, children }: IPictureProps) => (
  <figure className='my-8 rounded-xl border border-border p-4 max-sm:p-2'>
    <svg
      viewBox={`0 0 360 ${height}`}
      role='img'
      aria-label={label}
      className='mx-auto block w-full max-w-[540px]'
    >
      {children}
    </svg>
    <figcaption className='mt-3 text-center text-sm leading-6 text-muted break-keep'>
      {caption}
    </figcaption>
  </figure>
);

interface ITextProps {
  x: number;
  y: number;
  children: ReactNode;
  tone?: Tone | 'text';
  size?: number;
  bold?: boolean;
  anchor?: 'start' | 'middle' | 'end';
}

export const Label = ({
  x,
  y,
  children,
  tone = 'plain',
  size = 13,
  bold = false,
  anchor = 'middle',
}: ITextProps) => (
  <text
    x={x}
    y={y}
    fontSize={size}
    fontWeight={bold ? 700 : 400}
    textAnchor={anchor}
    fill={tone === 'text' ? COLOR.text : toneColor(tone)}
  >
    {children}
  </text>
);

// 실제 기술 이름. 비유와 구분되게 늘 파란 굵은 글씨로 쓴다.
// 나중에 빈칸 채우기로 바꿀 때 이 이름들만 가릴 수 있도록 Label과 나눠 둔다.
export const Name = ({
  x,
  y,
  children,
  anchor,
}: Pick<ITextProps, 'x' | 'y' | 'children' | 'anchor'>) => (
  <Label x={x} y={y} tone='link' bold anchor={anchor}>
    {children}
  </Label>
);

interface ICardProps {
  x: number;
  y: number;
  w: number;
  h?: number;
  // 비유 속 이름
  title: string;
  // 실제 기술 이름(파란 글자)
  tag?: string;
  // 짧은 설명 줄들
  lines?: string[];
  tone?: Tone;
}

export const Card = ({ x, y, w, h, title, tag, lines = [], tone = 'plain' }: ICardProps) => {
  const height = h ?? 34 + (tag ? 18 : 0) + lines.length * 18;
  const center = x + w / 2;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={height}
        rx={10}
        fill={COLOR.surface2}
        stroke={tone === 'plain' ? COLOR.line : toneColor(tone)}
        strokeWidth={tone === 'plain' ? 1 : 1.6}
      />
      <Label x={center} y={y + 22} tone='text' size={15} bold>
        {title}
      </Label>
      {tag && (
        <Name x={center} y={y + 40}>
          {tag}
        </Name>
      )}
      {lines.map((line, index) => (
        <Label key={line} x={center} y={y + (tag ? 59 : 41) + index * 18}>
          {line}
        </Label>
      ))}
    </g>
  );
};

interface IArrowProps {
  from: [number, number];
  to: [number, number];
  tone?: Tone;
  dashed?: boolean;
}

export const Arrow = ({ from, to, tone = 'plain', dashed = false }: IArrowProps) => {
  const angle = Math.atan2(to[1] - from[1], to[0] - from[0]);
  const wing = (offset: number) =>
    `${(to[0] - 9 * Math.cos(angle + offset)).toFixed(1)},${(to[1] - 9 * Math.sin(angle + offset)).toFixed(1)}`;
  const color = toneColor(tone);
  return (
    <g stroke={color} strokeWidth={1.8} fill='none' strokeLinecap='round' strokeLinejoin='round'>
      <line
        x1={from[0]}
        y1={from[1]}
        x2={to[0]}
        y2={to[1]}
        strokeDasharray={dashed ? '4 5' : undefined}
      />
      <polyline points={`${wing(0.5)} ${to[0]},${to[1]} ${wing(-0.5)}`} />
    </g>
  );
};

// 테두리만 있는 넓은 구역(방, 주차장 등)
export const Area = ({
  x,
  y,
  w,
  h,
  tone = 'plain',
  dashed = false,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  tone?: Tone;
  dashed?: boolean;
}) => (
  <rect
    x={x}
    y={y}
    width={w}
    height={h}
    rx={12}
    fill='none'
    stroke={tone === 'plain' ? COLOR.line : toneColor(tone)}
    strokeWidth={1.5}
    strokeDasharray={dashed ? '5 5' : undefined}
  />
);

export const Person = ({ x, y, tone = 'plain' }: { x: number; y: number; tone?: Tone }) => (
  <g fill={toneColor(tone)}>
    <circle cx={x} cy={y} r={8} />
    <path d={`M${x - 14} ${y + 28} a14 16 0 0 1 28 0 z`} />
  </g>
);

export const Bell = ({ x, y, tone = 'plain' }: { x: number; y: number; tone?: Tone }) => (
  <g fill={toneColor(tone)}>
    <path d={`M${x - 10} ${y + 8} q3 -3 3 -9 a7 7 0 0 1 14 0 q0 6 3 9 z`} />
    <circle cx={x} cy={y + 11} r={2.6} />
  </g>
);

export const Key = ({ x, y, tone = 'accent' }: { x: number; y: number; tone?: Tone }) => (
  <g stroke={toneColor(tone)} strokeWidth={2.6} fill='none' strokeLinecap='round'>
    <circle cx={x} cy={y} r={6} />
    <path d={`M${x + 6} ${y} h17 m-4 0 v6 m-6 -6 v5`} />
  </g>
);

export const Truck = ({ x, y, tone = 'plain' }: { x: number; y: number; tone?: Tone }) => (
  <g stroke={toneColor(tone)} strokeWidth={1.8} fill={COLOR.surface2} strokeLinejoin='round'>
    <rect x={x} y={y} width={44} height={28} rx={3} />
    <path d={`M${x + 44} ${y + 9} h12 l8 10 v9 h-20 z`} />
    <path d={`M${x + 8} ${y + 9} h26`} />
    <circle cx={x + 13} cy={y + 30} r={5} />
    <circle cx={x + 50} cy={y + 30} r={5} />
  </g>
);

// Git 커밋 하나(동그라미). faded는 이 방식에서 새로 만들어지지 않은 옛 커밋
export const Commit = ({
  x,
  y,
  name,
  tone = 'plain',
  dashed = false,
}: {
  x: number;
  y: number;
  name: string;
  tone?: Tone;
  dashed?: boolean;
}) => (
  <g>
    <circle
      cx={x}
      cy={y}
      r={14}
      fill={COLOR.surface2}
      stroke={toneColor(tone)}
      strokeWidth={2}
      strokeDasharray={dashed ? '3 3' : undefined}
    />
    <Label x={x} y={y + 5} tone='text' size={14} bold>
      {name}
    </Label>
  </g>
);

// 커밋 사이를 잇는 선. 뒤 커밋이 앞 커밋을 가리키지만, 읽기 쉽게 화살표 없이 잇는다
export const Link = ({
  from,
  to,
  tone = 'plain',
}: {
  from: [number, number];
  to: [number, number];
  tone?: Tone;
}) => (
  <line x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]} stroke={toneColor(tone)} strokeWidth={2} />
);

// 브랜치 이름표
export const Flag = ({
  x,
  y,
  children,
  tone = 'link',
}: {
  x: number;
  y: number;
  children: string;
  tone?: Tone;
}) => {
  const width = children.length * 8 + 14;
  return (
    <g>
      <rect
        x={x - width / 2}
        y={y - 14}
        width={width}
        height={20}
        rx={5}
        fill='none'
        stroke={toneColor(tone)}
        strokeWidth={1.4}
      />
      <Label x={x} y={y + 1} tone={tone} bold>
        {children}
      </Label>
    </g>
  );
};
