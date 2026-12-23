type ToggleDom = { icon: HTMLElement; section: HTMLElement; close: HTMLElement };

/** 단추를 누르면 창을 열고, 닫기나 Esc로 닫는다. onOpen은 커서를 어디에 둘지 정한다 */
export const toggleChatView = ({ icon, section, close }: ToggleDom, onOpen: () => void) => {
  const changeActive = (active: boolean) => {
    icon.classList.toggle('smp_active', active);
    section.classList.toggle('smp_active', active);
    icon.setAttribute('aria-expanded', String(active));
  };

  icon.addEventListener('click', iconOnClickHandler);
  close.addEventListener('click', closeOnClickHandler);
  section.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !e.isComposing && section.classList.contains('smp_active')) {
      closeOnClickHandler();
    }
    // 채팅에 쓰는 글자가 붙인 사이트의 단축키를 누르지 않게 한다
    e.stopPropagation();
  });

  function iconOnClickHandler() {
    changeActive(true);
    onOpen();
  }

  function closeOnClickHandler() {
    changeActive(false);
    // 닫으면 연 단추로 돌아간다. 키보드로 쓰는 사람이 자리를 잃지 않는다
    icon.focus({ preventScroll: true });
  }
};
