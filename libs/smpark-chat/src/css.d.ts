// 채팅창(widget)은 CSS를 글자로 받아 직접 넣고, 관리자 화면은 붙이는 앱의 도구에 맡긴다
declare module '*.css' {
  const css: string;
  export default css;
}
