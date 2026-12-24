import { Ask, Bytes, Deep, Flow, More, OneLine, Packets } from '@/shared/ui/mdx';
import { Term } from '@content/term';

import type { MDXComponents } from 'mdx/types';

// 노트 본문(MDX)의 태그마다 입힐 스타일과, import 없이 쓸 수 있는 컴포넌트.
// @next/mdx가 이 파일을 찾아 모든 .mdx에 적용한다(App Router에서 필수 파일).
// 색은 테마 변수(text-body, bg-surface-2 …)를 써서 다크·라이트 모두 맞는다.
const components: MDXComponents = {
  Term,
  Flow,
  Deep,
  OneLine,
  More,
  Packets,
  Bytes,
  Ask,
  h2: (props) => (
    <h2
      className='scroll-mt-24 mt-14 mb-4 text-[26px] font-bold text-text break-keep max-sm:text-[22px]'
      {...props}
    />
  ),
  h3: (props) => (
    <h3 className='scroll-mt-24 mt-8 mb-3 text-xl font-bold text-text break-keep' {...props} />
  ),
  p: (props) => <p className='my-4 text-[17px] leading-8 text-body break-keep' {...props} />,
  ul: (props) => <ul className='my-4 pl-6 list-disc text-[17px] leading-8 text-body' {...props} />,
  ol: (props) => (
    <ol className='my-4 pl-6 list-decimal text-[17px] leading-8 text-body' {...props} />
  ),
  li: (props) => <li className='my-1 break-keep' {...props} />,
  strong: (props) => <strong className='font-bold text-text' {...props} />,
  a: (props) => (
    // 근거로 단 바깥 글은 읽던 곳을 잃지 않게 새 창에서 연다. 사이트 안의 링크는 그대로 이동한다
    <a
      className='text-link underline underline-offset-4 hover:text-text'
      {...(/^https?:/.test(props.href ?? '') && { target: '_blank', rel: 'noreferrer' })}
      {...props}
    />
  ),
  code: (props) => (
    <code
      className='break-words font-inconsolata text-[0.95em] bg-surface-2 border border-border/60 rounded-sm px-1.5 py-0.5'
      {...props}
    />
  ),
  pre: (props) => (
    // 가로로 넘치면 키보드(화살표)로도 넘길 수 있게 초점을 받는다
    <pre
      tabIndex={0}
      className='scroll-hint my-6 p-4 overflow-x-auto [--hint-bg:var(--c-surface-2)] rounded-lg leading-7 [&_code]:bg-transparent [&_code]:border-0 [&_code]:p-0'
      {...props}
    />
  ),
  table: (props) => (
    <div tabIndex={0} className='scroll-hint my-6 overflow-x-auto'>
      <table
        className='w-full sm:min-w-[480px] border-collapse text-left text-[15px] max-sm:text-sm max-sm:[&_code]:[overflow-wrap:anywhere]'
        {...props}
      />
    </div>
  ),
  // 표의 맨 왼쪽 위처럼 글자가 없는 칸은 제목 칸이 아니다(화면 읽기 프로그램이 빈 제목을 읽는다)
  th: (props) => {
    const Cell = props.children ? 'th' : 'td';
    return (
      <Cell
        className='border-b-2 border-border py-2 pr-4 max-sm:pr-3 align-bottom font-bold break-keep'
        {...props}
      />
    );
  },
  td: (props) => (
    <td
      className='border-b border-border/60 py-2.5 pr-4 max-sm:pr-3 align-top text-body break-keep'
      {...props}
    />
  ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
