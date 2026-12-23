/** 동그라미 안의 수. label은 화면 읽기 프로그램이 읽는다 */
export const Count = ({ value, label }: { value: number; label: string }) => (
  <span className='smpChat__message__alarm'>
    <span className='smpChat__hidden'>{label}</span>
    <span aria-hidden='true'>{value > 99 ? '99+' : value}</span>
  </span>
);
