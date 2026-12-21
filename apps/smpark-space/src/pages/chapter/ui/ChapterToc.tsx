'use client';

import { useEffect, useState } from 'react';

interface ITocItem {
  id: string;
  text: string;
}

// 오른쪽 목차: 본문의 h2 제목을 모아 보여 주고, 지금 읽는 곳과 읽은 비율을 표시한다.
// 제목 id는 빌드할 때 rehype-slug가 붙인다.
export const ChapterToc = ({ articleId, extra }: { articleId: string; extra: ITocItem }) => {
  const [items, setItems] = useState<ITocItem[]>([]);
  const [activeId, setActiveId] = useState('');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const headings = Array.from(
      document.querySelectorAll<HTMLHeadingElement>(`#${articleId} h2[id], #${extra.id}`),
    );
    const toItem = (heading: HTMLHeadingElement) =>
      heading.id === extra.id ? extra : { id: heading.id, text: heading.textContent ?? '' };

    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, Math.round((window.scrollY / max) * 100)) : 0);
    };

    // IntersectionObserver는 관찰을 시작하자마자 한 번, 그 뒤로는 제목이 화면에 들어오고 나갈 때마다 부른다.
    // 목록과 읽은 비율도 이 첫 호출 때 채운다(effect 안에서 바로 setState 하지 않기 위해).
    // 화면 위쪽 30% 안에 들어온 제목을 "지금 읽는 곳"으로 본다.
    const observer = new IntersectionObserver(
      (entries) => {
        setItems(headings.map(toItem));
        updateProgress();
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length > 0) setActiveId(visible[0].target.id);
      },
      { rootMargin: '0px 0px -70% 0px' },
    );
    headings.forEach((heading) => observer.observe(heading));
    window.addEventListener('scroll', updateProgress, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', updateProgress);
    };
  }, [articleId, extra]);

  return (
    <nav aria-label='이 장의 목차' className='rounded-2xl border border-border bg-surface/90 p-5'>
      <p className='mb-3 text-[13px] font-bold tracking-wide text-muted'>이 장의 목차</p>
      <ol className='flex flex-col gap-2.5 text-sm'>
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={activeId === item.id ? 'location' : undefined}
              className={
                activeId === item.id
                  ? '-ml-3 block border-l-[3px] border-primary pl-2 font-bold text-text break-keep'
                  : 'block text-muted hover:text-text break-keep'
              }
            >
              {item.text}
            </a>
          </li>
        ))}
      </ol>
      <div className='mt-5 h-1.5 rounded bg-border/60' aria-hidden='true'>
        <div className='h-1.5 rounded bg-primary' style={{ width: `${progress}%` }} />
      </div>
      <p className='mt-2 text-xs text-muted'>{progress}% 읽음</p>
    </nav>
  );
};
