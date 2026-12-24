// 답을 접어 둔 짧은 질문. 먼저 내 말로 답해 보고 펼친다
export const Ask = ({ question, children }: { question: string; children: React.ReactNode }) => (
  <details className='my-3 rounded-xl border border-border px-5 py-3'>
    <summary className='cursor-pointer font-bold leading-7 break-keep'>{question}</summary>
    <div className='pt-1 [&_p]:text-base/6'>{children}</div>
  </details>
);
