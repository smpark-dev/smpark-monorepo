import type { Account, Profile } from 'next-auth';
import type { GithubEmail, GithubProfile } from 'next-auth/providers/github';

const TIMEOUT_MS = 5000;

/**
 * 깃허브가 본인 것이라고 확인한 대표 이메일. 프로필에는 확인했는지가 적혀 있지 않아 목록을 따로 묻는다.
 * 묻지 못해도 로그인은 된다. 답이 왔다는 메일만 받지 못한다
 */
export const fetchGithubEmail = async (accessToken = ''): Promise<string | undefined> => {
  try {
    const response = await fetch('https://api.github.com/user/emails', {
      headers: { Authorization: `Bearer ${accessToken}` },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!response.ok) return undefined;
    const emails = (await response.json()) as GithubEmail[];
    return emails.find(({ primary, verified }) => primary && verified)?.email;
  } catch {
    return undefined;
  }
};

/** 로그인한 곳이 확인한 이메일. smpark 계정의 것은 인증 서버가 알고 있어 여기서 다루지 않는다 */
export const verifiedEmailOf = (
  { provider }: Pick<Account, 'provider'>,
  profile?: Profile,
): string | undefined => {
  if (provider === 'google') {
    const { email, email_verified: isVerified } = (profile ?? {}) as Partial<
      Record<'email', string> & Record<'email_verified', boolean>
    >;
    return isVerified === true ? email : undefined;
  }
  if (provider === 'github') {
    return (profile as (GithubProfile & { verifiedEmail?: string }) | undefined)?.verifiedEmail;
  }
  return undefined;
};
