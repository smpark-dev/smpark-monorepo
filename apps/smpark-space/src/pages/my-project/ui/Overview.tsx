import type { INotebook } from '@/features/project-notes';

// 서버들의 관계와 로그인 흐름을 한눈에. 가운데 상자가 이야기의 중심이다
export const Overview = ({ boxes, steps }: INotebook['overview']) => (
  <section aria-label='전체 그림' className='mt-8 rounded-2xl bg-surface-2/60 p-5 max-sm:p-4'>
    <ul className='flex gap-3 max-md:flex-col'>
      {boxes.map((box, index) => (
        <li
          key={box.title}
          className={`relative flex-1 rounded-xl border bg-surface p-4 ${
            index === 1 ? 'border-primary' : 'border-border'
          }`}
        >
          {index > 0 && (
            <span
              aria-hidden='true'
              className='absolute left-0 top-1/2 z-10 -ml-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary p-1 max-md:left-1/2 max-md:top-0 max-md:-mt-1.5 max-md:ml-0 max-md:rotate-90'
            >
              <svg viewBox='0 0 16 16' className='size-4 fill-none stroke-white stroke-[1.75]'>
                <path d='M2 5.5h11m-3-3 3 3M14 10.5H3m3 3-3-3' />
              </svg>
            </span>
          )}
          <h2 className='font-bold break-keep'>{box.title}</h2>
          <p className='text-[13px] leading-6 text-link break-keep'>{box.sub}</p>
          <ul className='mt-2 flex flex-col gap-1.5 text-sm leading-6 text-body break-keep'>
            {box.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
    <ol className='mt-5 flex flex-col gap-2.5'>
      {steps.map((step, index) => (
        <li key={step} className='flex gap-3 text-[15px] leading-7 text-body break-keep'>
          <span
            aria-hidden='true'
            className='mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/15 text-[13px] font-bold text-link'
          >
            {index + 1}
          </span>
          <span>{step}</span>
        </li>
      ))}
    </ol>
  </section>
);
