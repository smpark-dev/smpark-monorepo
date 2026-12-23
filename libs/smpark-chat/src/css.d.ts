// CSS를 글자로 받아 울타리(Shadow DOM) 안에 직접 넣는다(build.mjs)
declare module '*.css' {
  const css: string;
  export default css;
}
