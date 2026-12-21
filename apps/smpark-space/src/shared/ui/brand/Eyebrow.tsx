// 제목 위의 작은 이름표(예: NETWORK · CHAPTER 01). 로고와 같은 글꼴로 브랜드 인상을 잇는다.
// 색은 파랑(구조·이동). 코랄은 '자주 나옴'처럼 꼭 눈에 띄어야 하는 곳에만 쓴다.
export const Eyebrow = ({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <p
      className={`font-inconsolata text-xs font-bold uppercase tracking-[0.3rem] text-link ${className}`}
    >
      {children}
    </p>
  );
};
