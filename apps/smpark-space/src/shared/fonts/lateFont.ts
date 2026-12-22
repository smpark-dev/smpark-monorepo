// 본문 글꼴이 늦으면 이번 화면은 기기 글꼴로 정해서, 읽는 도중에 글꼴이 바뀌지 않게 한다.
// 첫 화면을 그리고 0.1초 뒤에 본다. 받던 글꼴은 저장되므로 다음에 열 때는 처음부터 나온다.
// 글꼴 이름은 next/font가 변수 이름(notoSans)으로 짓는다. data-late-font의 모양은 globals.css에 있다.
export const LATE_FONT_SCRIPT = `requestAnimationFrame(function(){setTimeout(function(){document.fonts.forEach(function(f){if(f.family.indexOf('notoSans')>=0&&f.status==='loading')document.documentElement.dataset.lateFont='';});},100);});`;
