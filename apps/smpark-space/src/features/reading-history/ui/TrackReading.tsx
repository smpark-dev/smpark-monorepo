'use client';

import { useEffect } from 'react';

import { recordVisit } from '../lib/visits';

interface ITrackReadingProps {
  // '분야/장'
  chapter: string;
  title: string;
}

// 헤더 아래로 이만큼 들어온 제목부터 "읽는 중"으로 본다
const READING_LINE = 160;
const WAIT_MS = 500;

const currentHeading = () => {
  const headings = document.querySelectorAll<HTMLElement>('main h2[id], main h3[id]');
  const passed = Array.from(headings).filter(
    (heading) => heading.getBoundingClientRect().top <= READING_LINE,
  );
  const last = passed.at(-1);
  return last && { id: last.id, text: last.textContent ?? '' };
};

/**
 * 어느 장의 어디까지 읽었는지 이 브라우저에 남긴다. 화면에는 아무것도 그리지 않는다.
 * 나갈 때 한 번에 적지 않고 읽는 동안 적는다. 웹이 갑자기 꺼지면 나가는 신호가 오지 않기 때문이다.
 */
export const TrackReading = ({ chapter, title }: ITrackReadingProps) => {
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;

    const save = () => {
      timer = undefined;
      recordVisit({ chapter, title, at: Date.now(), heading: currentHeading() });
    };
    // 스크롤하는 동안 0.5초에 한 번만 적는다
    const onScroll = () => {
      timer ??= setTimeout(save, WAIT_MS);
    };

    recordVisit({ chapter, title, at: Date.now() });
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      clearTimeout(timer);
    };
  }, [chapter, title]);

  return null;
};
