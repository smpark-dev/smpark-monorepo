import { useSyncExternalStore } from 'react';

type Store<State> = { subscribe: (listener: () => void) => () => void; getState: () => State };

/** 핵심이 들고 있는 상태를 React 화면에 잇는다 */
export const useChatState = <State>({ subscribe, getState }: Store<State>): State =>
  useSyncExternalStore(subscribe, getState, getState);
