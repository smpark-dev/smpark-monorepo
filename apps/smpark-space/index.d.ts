declare module '*.svg' {
  const SVGComponent: FunctionComponent<
    SVGProps<SVGSVGElement> & {
      title?: string;
      className?: string;
      style?: CSSProperties;
    }
  >;

  export default SVGComponent;
}

// 전역 CSS를 부수 효과로 import할 때('@/app/styles/globals.css')의 타입 선언.
// TypeScript 6부터 이런 import도 선언이 있는지 검사한다(noUncheckedSideEffectImports).
declare module '*.css';
