interface IPacket {
  // 첫 패킷이 나간 때부터 잰 시각(ms)
  at: number;
  from: 'browser' | 'server';
  // 패킷의 실제 이름(예: SYN)
  name: string;
  // 무슨 뜻인지 쉬운 말
  note: string;
  bytes: number;
}

interface IPacketsProps {
  label: string;
  packets: IPacket[];
  // 보내는 쪽의 이름. 브라우저가 아닌 프로그램으로 실험했을 때 바꾼다
  client?: string;
}

// 실제로 잡은 패킷을 오간 순서대로 보여 준다. 화살표가 오른쪽이면 브라우저가 보낸 것이다
export const Packets = ({ label, packets, client = '브라우저' }: IPacketsProps) => (
  <figure className='my-6 rounded-xl border border-border bg-surface-2 px-5 py-4 max-sm:px-3'>
    <figcaption className='mb-3 text-sm text-muted break-keep'>{label}</figcaption>
    <div
      aria-hidden='true'
      className='mb-1 flex justify-between pl-20 text-[13px] font-bold text-link max-sm:pl-14'
    >
      <span>{client}</span>
      <span>서버</span>
    </div>
    <ol>
      {packets.map(({ at, from, name, note, bytes }, index) => (
        <li key={index} className='flex border-t border-border/60 py-2.5'>
          <span className='w-20 shrink-0 font-inconsolata text-sm leading-6 text-muted max-sm:w-14 max-sm:text-[13px]'>
            {at}ms
          </span>
          <div className='min-w-0 flex-1'>
            <p className='flex flex-wrap items-baseline justify-between gap-x-3 leading-6'>
              <strong className='text-[15px]'>{name}</strong>
              <span className='font-inconsolata text-[13px] text-muted'>{bytes}바이트</span>
            </p>
            <div className='flex items-center text-link'>
              <span className='sr-only'>보낸 쪽: {from === 'browser' ? client : '서버'}</span>
              {from === 'server' && <ArrowHead className='rotate-180' />}
              <span className='h-px flex-1 bg-current' />
              {from === 'browser' && <ArrowHead />}
            </div>
            <p className='text-sm leading-6 text-body break-keep'>{note}</p>
          </div>
        </li>
      ))}
    </ol>
  </figure>
);

const ArrowHead = ({ className }: { className?: string }) => (
  <svg aria-hidden='true' width='8' height='10' viewBox='0 0 8 10' className={className}>
    <path d='M0 0 8 5 0 10z' fill='currentColor' />
  </svg>
);
