// 사이트 주소 뒤에 붙는 우리 값. login이면 답하는 사람의 로그인, open이면 창 열기
export const START = 'smpchat';

/** 주소에서 우리 것만 뺀다. 새로고침하거나 주소를 복사해도 다시 쓰이지 않는다 */
export const takeParam = (name: string) => {
  const url = new URL(window.location.href);
  const value = url.searchParams.get(name);
  if (value === null) return undefined;
  url.searchParams.delete(name);
  window.history.replaceState(window.history.state, '', url);
  return value;
};
