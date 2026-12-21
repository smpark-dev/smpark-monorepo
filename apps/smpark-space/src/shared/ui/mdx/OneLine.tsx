// "한 줄로" 요약 상자. 각 단계 설명의 맨 앞에 둔다.
export const OneLine = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className='my-5 rounded-xl bg-surface-2 px-5 py-4 leading-8 text-body break-keep'>
      <strong className='text-text'>한 줄로: </strong>
      {children}
    </div>
  );
};
