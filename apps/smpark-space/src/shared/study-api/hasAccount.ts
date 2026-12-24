// 기록을 계정에 둘 수 있는 로그인. 게스트 로그인은 없앴지만, 그 전에 받은 쿠키가 남아 있을 수 있어
// 모르는 로그인은 계정이 없는 것으로 본다
const ACCOUNT_PROVIDERS = ['smpark', 'google', 'github'];

export const hasAccount = (provider?: string) => ACCOUNT_PROVIDERS.includes(provider ?? '');
