import User from '@domain/user/entities/User';

export interface IEmailVerificationService {
  // 인증 토큰을 만들어 저장하고 인증 메일을 보낸다
  sendVerification(user: User): Promise<void>;
  // 링크의 토큰으로 인증을 완료한다. 실패하면 400
  verify(token?: string): Promise<void>;
  // 아직 인증하지 않은 가입자에게만 다시 보낸다. 없는 이메일이어도 에러를 내지 않는다(계정 열거 방지)
  resend(email?: string): Promise<void>;
}
