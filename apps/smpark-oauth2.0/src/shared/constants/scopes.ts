// 모든 요청이 함께 쓰는 공용 상수이므로 잠가 둔다.
// - Object.freeze: 실행 중에 값을 바꾸려 하면 에러가 난다(ESM은 strict 모드)
// - freeze의 반환 타입이 Readonly라서, 코드에서 고치려 하면 TypeScript가 컴파일 단계에서 막는다
export const DEFAULT_SCOPE = Object.freeze({ id: true, email: false, name: false });
export const TRANSLATIONS_SCOPE = Object.freeze({ id: '아이디', email: '이메일', name: '이름' });
