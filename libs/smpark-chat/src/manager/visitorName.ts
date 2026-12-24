import type { ManagedRoom } from '../core/types';

/** 로그인한 사람은 아이디로, 아이디를 모르면 로그인한 곳과 번호로 부른다. 인증 서버의 알림 메일도 같은 이름을 쓴다 */
export const visitorName = ({ login, number }: Pick<ManagedRoom, 'login' | 'number'>) => {
  if (login?.provider === 'smpark') return login.id;
  if (login) return `${login.provider === 'google' ? '구글' : '깃허브'} 사용자 ${number}`;
  return `방문자 ${number}`;
};
