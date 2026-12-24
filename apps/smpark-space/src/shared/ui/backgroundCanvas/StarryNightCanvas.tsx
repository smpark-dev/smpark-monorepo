'use client';

import { useEffect, useRef } from 'react';

import { useStarLevel, useTheme } from '@/shared/lib';

import { StarryNight } from './services/StarryNight';

// 별 배경. 밝은 테마이거나 별을 0개로 골랐으면 그리지 않는다(보이지 않는 애니메이션이 CPU를 쓰지 않게).
export const StarryNightCanvas = () => {
  const { theme } = useTheme();
  const level = useStarLevel();

  return theme === 'dark' && level > 0 ? <StarryNightLayer level={level} /> : null;
};

const StarryNightLayer = ({ level }: { level: number }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const starryNightRef = useRef<StarryNight>(null);
  const firstLevel = useRef(level);

  useEffect(() => {
    if (!canvasRef.current) return undefined;
    const starryNight = new StarryNight(canvasRef.current, firstLevel.current);
    starryNightRef.current = starryNight;
    starryNight.start();
    return () => starryNight.stop();
  }, []);

  // 별 배경을 새로 만들지 않고 별만 더하거나 뺀다
  useEffect(() => starryNightRef.current?.setLevel(level), [level]);

  return <canvas ref={canvasRef} className='canvas-layer' aria-hidden='true' />;
};
