import { useEffect } from 'react';

import type { RefObject } from 'react';

/** 휴대폰 자판이 올라오면 남은 화면에 창을 맞춘다. 맞추지 않으면 입력 칸이 자판에 가린다 */
export const useVisibleHeight = (ref: RefObject<HTMLElement | null>) => {
  useEffect(() => {
    const viewport = window.visualViewport;
    if (!viewport) return undefined;
    const fit = () => {
      ref.current?.style.setProperty('--_height', `${viewport.height}px`);
      ref.current?.style.setProperty('--_top', `${viewport.offsetTop}px`);
    };
    fit();
    viewport.addEventListener('resize', fit);
    viewport.addEventListener('scroll', fit);
    return () => {
      viewport.removeEventListener('resize', fit);
      viewport.removeEventListener('scroll', fit);
    };
  }, [ref]);
};
