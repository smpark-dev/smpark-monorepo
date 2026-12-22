// 기록을 계정에 둘 수 있는 로그인. 게스트는 누구인지 구분할 수 없어 이 브라우저에 둔다
const ACCOUNT_PROVIDERS = ['smpark', 'google', 'github'];

export const hasAccount = (provider?: string) => ACCOUNT_PROVIDERS.includes(provider ?? '');
