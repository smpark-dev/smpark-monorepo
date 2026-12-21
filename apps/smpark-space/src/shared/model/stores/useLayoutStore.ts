import { RefObject } from 'react';
import { create } from 'zustand';

interface IUseLayoutStore {
  headerRef: RefObject<HTMLDivElement | null> | null;
  mainRef: RefObject<HTMLDivElement | null> | null;
  setHeaderRef: (ref: RefObject<HTMLDivElement | null>) => void;
  setMainRef: (ref: RefObject<HTMLDivElement | null>) => void;
}

export const useLayoutStore = create<IUseLayoutStore>((set) => ({
  mainRef: null,
  headerRef: null,
  setHeaderRef: (ref) => set({ headerRef: ref }),
  setMainRef: (ref) => set({ mainRef: ref }),
}));
