'use client';

import { useSyncExternalStore } from 'react';

import { addVisit, parseVisits } from './history';

import type { IVisit } from './history';

const KEY = 'reading-history';
const NONE: IVisit[] = [];

let current: IVisit[] | undefined;
const listeners = new Set<() => void>();

const load = (): IVisit[] => {
  try {
    return parseVisits(localStorage.getItem(KEY));
  } catch {
    return NONE;
  }
};

const read = (): IVisit[] => {
  current ??= load();
  return current;
};

const write = (visits: IVisit[]) => {
  current = visits;
  try {
    localStorage.setItem(KEY, JSON.stringify(visits));
  } catch {
    // 저장이 막힌 브라우저에서는 이번 방문 동안만 남는다
  }
  listeners.forEach((listener) => listener());
};

const subscribe = (onChange: () => void) => {
  listeners.add(onChange);
  // 다른 탭에서 본 것도 반영한다
  const onStorage = (event: StorageEvent) => {
    if (event.key !== KEY) return;
    current = undefined;
    onChange();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener('storage', onStorage);
  };
};

// 다른 탭이 그사이 적은 것을 지우지 않게 저장소에서 새로 읽어 더한다
export const recordVisit = (visit: IVisit) => write(addVisit(load(), visit));
export const clearVisits = () => write(NONE);

/** 이 브라우저에서 최근에 본 장. 새것이 앞에 온다 */
export const useVisits = () => useSyncExternalStore(subscribe, read, () => NONE);
