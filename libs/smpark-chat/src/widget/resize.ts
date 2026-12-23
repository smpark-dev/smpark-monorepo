import type { ChatDom } from './drawChatHTML';

/**
 * 휴대폰에서는 화면 전체를 쓰고(section.css), 자판이 올라오면 남은 높이에 창을 맞춘다.
 * 맞추지 않으면 입력 칸이 자판에 가린다. 열려 있는 동안 뒤의 글은 움직이지 않게 한다.
 */
export const resize = ({ section }: ChatDom) => {
  const narrow = window.matchMedia('(max-width: 639px)');
  const viewport = window.visualViewport;
  let locked: string | undefined;

  const changeMobileSize = () => {
    if (!viewport) return;
    section.style.setProperty('--_height', `${viewport.height}px`);
    section.style.setProperty('--_top', `${viewport.offsetTop}px`);
  };
  const lockScroll = () => {
    const lock = narrow.matches && section.classList.contains('smp_active');
    if (lock === (locked !== undefined)) return;
    if (lock) {
      locked = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = locked ?? '';
      locked = undefined;
    }
  };

  const observer = new MutationObserver(lockScroll);
  observer.observe(section, { attributeFilter: ['class'] });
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
