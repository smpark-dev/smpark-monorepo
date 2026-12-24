/**
 * 휴대폰에서는 화면 전체를 쓰고(CSS), 자판이 올라오면 남은 높이에 창을 맞춘다.
 * 맞추지 않으면 입력 칸이 자판에 가린다. 열려 있는 동안 뒤의 글은 움직이지 않게 한다.
 */
export const resize = (layout: HTMLElement, maxWidth: number, isOpen: () => boolean) => {
  const narrow = window.matchMedia(`(max-width: ${maxWidth}px)`);
  const viewport = window.visualViewport;
  let locked: string | undefined;

  const changeMobileSize = () => {
    if (!viewport) return;
    layout.style.setProperty('--_height', `${viewport.height}px`);
    layout.style.setProperty('--_top', `${viewport.offsetTop}px`);
  };
  const lockScroll = () => {
    const lock = narrow.matches && isOpen();
    if (lock === (locked !== undefined)) return;
    if (lock) {
      locked = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = locked ?? '';
      locked = undefined;
    }
  };

  // 열고 닫는 일은 class로 하므로, class가 바뀔 때 본다
  const observer = new MutationObserver(lockScroll);
  observer.observe(layout, { subtree: true, attributeFilter: ['class'] });
  narrow.addEventListener('change', lockScroll);
  viewport?.addEventListener('resize', changeMobileSize);
  viewport?.addEventListener('scroll', changeMobileSize);
  changeMobileSize();

  return () => {
    observer.disconnect();
    narrow.removeEventListener('change', lockScroll);
    viewport?.removeEventListener('resize', changeMobileSize);
    viewport?.removeEventListener('scroll', changeMobileSize);
    if (locked !== undefined) document.body.style.overflow = locked;
  };
};
