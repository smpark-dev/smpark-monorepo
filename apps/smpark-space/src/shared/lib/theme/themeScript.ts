// 'use client' 파일에 두면 서버에서는 글자가 아니라 참조가 되어, 다른 글자와 이어 붙일 수 없다
export const THEME_STORAGE_KEY = 'theme';

/**
 * 첫 화면이 그려지기 전에 <head>에서 실행하는 스크립트.
 * React가 뜬 뒤에 테마를 바꾸면 잠깐 다른 색이 보였다가 바뀌는 깜빡임이 생기기 때문이다.
 * 저장된 선택이 없으면 기존 디자인(다크)으로 시작한다.
 */
export const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('${THEME_STORAGE_KEY}');document.documentElement.dataset.theme=t==='light'?'light':'dark';}catch(e){document.documentElement.dataset.theme='dark';}})();`;
