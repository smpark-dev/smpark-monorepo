interface IField {
  // 실제로 오간 바이트(16진수)
  hex: string;
  name: string;
  meaning: React.ReactNode;
}

// 패킷의 바이트를 앞에서부터 잘라 칸마다 무엇인지 보여 준다
export const Bytes = ({ label, fields }: { label: string; fields: IField[] }) => (
  <figure className='my-6 rounded-xl border border-border bg-surface-2 px-5 py-4 max-sm:px-4'>
    <figcaption className='mb-2 text-sm text-muted break-keep'>{label}</figcaption>
    <dl>
      {fields.map(({ hex, name, meaning }) => (
        <div
          key={name}
          className='grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-x-5 border-t border-border/60 py-2.5 max-sm:grid-cols-1'
        >
          <dt>
            <code className='font-inconsolata text-[15px] leading-6 text-link break-words'>
              {hex}
            </code>
          </dt>
          <dd className='text-[15px] leading-6 text-body break-keep [overflow-wrap:anywhere]'>
            <strong className='text-text'>{name}</strong>
            <span className='block'>{meaning}</span>
          </dd>
        </div>
      ))}
    </dl>
  </figure>
);
