const PATHS = ['/oauth/authorize', '/oauth/chat/login'];

/**
 * 가입·로그인 뒤 돌아갈 주소(returnTo)를 검사한다.
 * 이 서버의 인가 주소(/oauth/authorize?…)와 채팅 로그인 주소(/oauth/chat/login?…)만 허용한다. 다른 사이트 주소(https://evil.com, //evil.com)나
 * 다른 경로를 넣어 사용자를 엉뚱한 곳으로 보내는 데(오픈 리다이렉트) 쓰이지 않게 하기 위해서다.
 * 허용하지 않는 값이면 undefined를 돌려준다(그러면 평소처럼 /login으로 간다).
 */
export const safeReturnTo = (value: unknown): string | undefined => {
  const path = typeof value === 'string' && PATHS.find((name) => value.startsWith(`${name}?`));
  if (typeof value !== 'string' || !path || value.includes('\\')) {
    return undefined;
  }
  try {
    const url = new URL(value, 'http://same.origin');
    if (url.origin !== 'http://same.origin' || url.pathname !== path) {
      return undefined;
    }
  } catch {
    return undefined;
  }
  return value;
};
