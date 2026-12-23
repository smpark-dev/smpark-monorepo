const LINE = {
  fill: 'none',
  stroke: 'currentColor',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
} as const;

export const ChatIcon = () => (
  <svg {...LINE} width='20' height='20' viewBox='0 0 24 24' strokeWidth='2'>
    <path d='M4 5h16v11H10l-4.5 4v-4H4z' />
  </svg>
);

export const CloseIcon = () => (
  <svg {...LINE} width='20' height='20' viewBox='0 0 24 24' strokeWidth='2'>
    <path d='M6 6l12 12M18 6L6 18' />
  </svg>
);

export const BackIcon = () => (
  <svg {...LINE} width='22' height='22' viewBox='0 0 24 24' strokeWidth='2'>
    <path d='M15 5l-7 7 7 7' />
  </svg>
);

export const SendIcon = () => (
  <svg {...LINE} width='18' height='18' viewBox='0 0 24 24' strokeWidth='2.4'>
    <path d='M12 19V5M6 11l6-6 6 6' />
  </svg>
);

/** 보냄은 체크 하나, 읽음은 둘. 색만으로 가르지 않게 모양도 다르다 */
export const CheckIcon = ({ read }: { read: boolean }) => (
  <svg
    {...LINE}
    className={read ? 'smpchat-read' : undefined}
    width={read ? 19 : 13}
    height='12'
    viewBox={`0 0 ${read ? 19 : 13} 12`}
    strokeWidth='1.9'
  >
    <path d='M1.5 6.5L5 10l6.5-8' />
    {read && <path d='M9 9l1.2 1L17 2' />}
  </svg>
);
