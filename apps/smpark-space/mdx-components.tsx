import type { MDXComponents } from 'mdx/types';

// 노트 본문(MDX)의 태그마다 입힐 스타일.
// @next/mdx가 이 파일을 찾아 모든 .mdx에 적용한다(App Router에서 필수 파일).
const components: MDXComponents = {
  h2: (props) => (
    <h2 className='mt-12 mb-4 text-2xl font-bold text-text max-sm:text-xl' {...props} />
  ),
  h3: (props) => <h3 className='mt-8 mb-3 text-xl font-bold text-text' {...props} />,
  p: (props) => <p className='my-4 leading-8 text-[#dedee2] break-keep' {...props} />,
  ul: (props) => <ul className='my-4 pl-6 list-disc leading-8 text-[#dedee2]' {...props} />,
  ol: (props) => <ol className='my-4 pl-6 list-decimal leading-8 text-[#dedee2]' {...props} />,
  li: (props) => <li className='my-1 break-keep' {...props} />,
  strong: (props) => <strong className='font-bold text-text' {...props} />,
  a: (props) => (
    <a className='text-primary underline underline-offset-4 hover:text-secondary' {...props} />
  ),
  code: (props) => (
    <code className='font-inconsolata text-[0.95em] bg-black/40 rounded px-1.5 py-0.5' {...props} />
  ),
  pre: (props) => (
    <pre
      className='my-6 p-4 overflow-x-auto bg-black/40 rounded-lg leading-7 [&_code]:bg-transparent [&_code]:p-0'
      {...props}
    />
  ),
  table: (props) => (
    <div className='my-6 overflow-x-auto'>
      <table className='w-full min-w-[480px] border-collapse text-left text-[0.95rem]' {...props} />
    </div>
  ),
  th: (props) => <th className='border-b border-white/30 py-2 pr-4 font-bold' {...props} />,
  td: (props) => (
    <td
      className='border-b border-white/10 py-2 pr-4 align-top text-[#dedee2] break-keep'
      {...props}
    />
  ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
