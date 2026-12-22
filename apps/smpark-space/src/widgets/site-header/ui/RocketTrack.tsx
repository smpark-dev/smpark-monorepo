'use client';

/* eslint-disable @next/next/no-img-element -- 움직임 줄이기 설정에 따라 그림을 바꾸려고 <picture>를 쓴다(next/image는 <picture>를 못 쓴다) */

import { useEffect, useRef } from 'react';

const ROCKET = { width: 50, height: 30 };
const PLANET = 32;

/**
 * 지구 → 화성 길 위의 로켓. 페이지를 내린 비율만큼 로켓이 화성 쪽으로 간다(= 읽은 정도).
 * 위로 올리면 로켓이 뒤돌아 지구 쪽을 본다. 옛 홈페이지 헤더(RocketGuide)의 동작을 이어 온 것.
 * 예전과 달리 스크롤마다 바로 계산하지 않고 화면을 그릴 때 한 번만 계산하고(requestAnimationFrame),
 * React 상태 대신 style을 직접 바꿔 다시 그리기(re-render)를 만들지 않는다.
 */
export const RocketTrack = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const rocketRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const rocket = rocketRef.current;
    if (!track || !rocket) return undefined;

    let lastY = window.scrollY;
    let facingBack = false;
    let frame = 0;

    const render = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      const road = track.clientWidth - PLANET * 2 - ROCKET.width;

      if (window.scrollY !== lastY) facingBack = window.scrollY < lastY;
      lastY = window.scrollY;

      rocket.style.transform = `translateX(${Math.round(ratio * road)}px) scaleX(${facingBack ? -1 : 1})`;
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };

    render();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  // 좁은 화면에서는 이 길을 숨긴다. lazy로 두면 숨은 그림은 받지 않는다
  return (
    <div
      ref={trackRef}
      aria-hidden='true'
      className='relative flex h-[34px] w-full items-center justify-between'
    >
      <img src='/imgs/space/earth.webp' alt='' loading='lazy' width={PLANET} height={PLANET} />
      <span className='absolute left-[40px] right-[40px] top-1/2 border-t border-dashed border-muted/40' />
      <div
        ref={rocketRef}
        className='absolute top-[2px] motion-safe:transition-transform motion-safe:duration-150'
        style={{ left: PLANET }}
      >
        <picture>
          <source
            media='(prefers-reduced-motion: reduce)'
            srcSet='/imgs/space/space_ship_still.webp'
          />
          <img
            src='/imgs/space/space_ship.webp'
            alt=''
            loading='lazy'
            width={ROCKET.width}
            height={ROCKET.height}
          />
        </picture>
      </div>
      <img src='/imgs/space/mars.webp' alt='' loading='lazy' width={PLANET} height={PLANET} />
    </div>
  );
};
