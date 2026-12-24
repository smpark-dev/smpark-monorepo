interface IFlowStep {
  // 쉬운 말(비유)
  title: string;
  description: string;
  // 실제 기술 이름표(예: DNS)
  tag?: string;
}

interface IFlowProps {
  steps: IFlowStep[];
  // 그림을 말로 설명한 문장(화면 읽기 프로그램용)
  label: string;
}

// 단계 흐름 그림. 넓은 화면에서는 한 줄로, 좁은 화면에서는 두 줄·한 줄로 쌓인다.
export const Flow = ({ steps, label }: IFlowProps) => {
  return (
    <ol
      aria-label={label}
      className='my-8 grid grid-cols-5 gap-3 max-md:grid-cols-2 max-xs:grid-cols-1'
    >
      {steps.map((step, index) => (
        <li
          key={step.title}
          className='flex flex-col gap-1.5 rounded-xl border border-border bg-surface-2 p-4'
        >
          <span className='font-josefin text-[13px] text-link'>STEP {index + 1}</span>
          <strong className='text-[17px] break-keep'>{step.title}</strong>
          <span className='text-sm leading-6 text-muted break-keep'>{step.description}</span>
          {step.tag && (
            <span className='mt-1 self-start rounded-md bg-level-basic px-2 py-0.5 text-[13px] font-bold text-white'>
              {step.tag}
            </span>
          )}
        </li>
      ))}
    </ol>
  );
};
