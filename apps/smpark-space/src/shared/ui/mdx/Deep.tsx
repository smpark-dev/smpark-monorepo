// 심화 내용은 접어 둔다. 처음 읽을 때는 건너뛰어도 흐름이 끊기지 않게.
export const Deep = ({ title, children }: { title: string; children: React.ReactNode }) => {
  return (
    <details className='my-6 rounded-xl border border-border px-5 py-3'>
      <summary className='cursor-pointer text-[15px] text-link'>
        더 알고 싶다면: {title} (심화)
      </summary>
      <div className='pt-1 text-[15px] [&_p]:text-[15px]'>{children}</div>
    </details>
  );
};
