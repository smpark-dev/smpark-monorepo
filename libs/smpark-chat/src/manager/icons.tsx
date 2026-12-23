import { CHECK, ICONS } from '../styles/iconPaths';

const LINE = {
  fill: 'none',
  stroke: 'currentColor',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
} as const;

export const Icon = ({ name }: { name: keyof typeof ICONS }) => {
  const { size, stroke, paths } = ICONS[name];
  return (
    <svg {...LINE} width={size} height={size} viewBox='0 0 24 24' strokeWidth={stroke}>
      {paths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
};

export const CheckIcon = ({ read }: { read: boolean }) => {
  const { width, paths } = CHECK[read ? 'read' : 'sent'];
  return (
    <svg
      {...LINE}
      className={read ? 'smpChat__dialog__observe' : undefined}
      width={width}
      height='12'
      viewBox={`0 0 ${width} 12`}
      strokeWidth='1.9'
    >
      {paths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
};
