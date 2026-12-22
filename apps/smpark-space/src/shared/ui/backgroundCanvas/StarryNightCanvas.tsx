'use client';

import { useEffect, useRef } from 'react';

import { useTheme } from '@/shared/lib';

import { StarryNight } from './services/StarryNight';

// 별 배경. 밝은 테마에서는 그리지 않는다(흰 바탕에 별은 보이지 않고, 애니메이션만 CPU를 쓴다).
export const StarryNightCanvas = () => {
  const { theme } = useTheme();

  return theme === 'dark' ? <StarryNightLayer /> : null;
};

const StarryNightLayer = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return undefined;
    const starryNight = new StarryNight(canvasRef.current);
    starryNight.start();
    return () => starryNight.stop();
  }, []);

  return <canvas ref={canvasRef} className='canvas-layer' aria-hidden='true' />;
};
