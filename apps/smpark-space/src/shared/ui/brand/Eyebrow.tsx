// 제목 위의 작은 이름표(예: NETWORK · CHAPTER 01). 로고와 같은 글꼴·색으로 브랜드 인상을 잇는다.
export const Eyebrow = ({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <p
      className={`font-inconsolata text-xs font-bold uppercase tracking-[0.3rem] text-accent ${className}`}
    >
      {children}
    </p>
  );
};
