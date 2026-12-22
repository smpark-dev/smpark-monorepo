'use client';

import { useSyncExternalStore } from 'react';

// 별의 양(%). 100이 원래 개수, 0이면 별 배경을 그리지 않는다
export const STAR_LEVEL = { min: 0, max: 200, step: 10, normal: 100 };

const STORAGE_KEY = 'star-level';

// 저장된 글자를 읽는다. 없거나 잘못된 값이면 원래 개수로 본다
export const parseStarLevel = (saved: string | null): number => {
  const level = saved ? Number(saved) : NaN;
  return level >= STAR_LEVEL.min && level <= STAR_LEVEL.max ? level : STAR_LEVEL.normal;
};

let current: number | undefined;
const listeners = new Set<() => void>();

const read = (): number => {
  if (current === undefined) {
    try {
      current = parseStarLevel(localStorage.getItem(STORAGE_KEY));
    } catch {
      current = STAR_LEVEL.normal;
    }
  }
  return current;
};

const subscribe = (onChange: () => void) => {
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
  };
};

export const setStarLevel = (level: number): void => {
  current = level;
  try {
    localStorage.setItem(STORAGE_KEY, String(level));
  } catch {
    // 저장이 막힌 브라우저(사생활 보호 모드 등)에서는 이번 방문 동안만 적용된다
  }
  listeners.forEach((listener) => listener());
};

export const useStarLevel = () => useSyncExternalStore(subscribe, read, () => STAR_LEVEL.normal);
