export interface IUserEmailVerificationUseCase {
  verify(token?: string): Promise<void>;
  resend(email?: string): Promise<void>;
}
