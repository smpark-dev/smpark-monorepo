import { HttpError } from '@adapters/shared/errors/HttpError';
import { ERROR_MESSAGES } from '@constants/errorMessages';

export class UserRegisterRequestDTO {
  id?: string;
  password?: string;
  name?: string;
  email?: string;

  constructor(data: {
    id: string;
    password: string;
    passwordConfirm?: string;
    name: string;
    email: string;
  }) {
    this.id = data.id;
    this.password = data.password;
    this.name = data.name;
    this.email = data.email;

    if (!this.id) {
      throw new HttpError(400, ERROR_MESSAGES.VALIDATION.MISSING.ID);
    }
    if (!this.password) {
      throw new HttpError(400, ERROR_MESSAGES.VALIDATION.MISSING.PASSWORD);
    }
    // 비밀번호 확인: 화면에서도 검사하지만, 화면을 거치지 않고 API로 직접 보낸 요청도 막는다
    if (!data.passwordConfirm) {
      throw new HttpError(400, ERROR_MESSAGES.VALIDATION.MISSING.PASSWORD_CONFIRM);
    }
    if (data.passwordConfirm !== data.password) {
      throw new HttpError(400, ERROR_MESSAGES.VALIDATION.MISMATCH.PASSWORD_CONFIRM);
    }
    if (!this.name) {
      throw new HttpError(400, ERROR_MESSAGES.VALIDATION.MISSING.NAME);
    }
    if (!this.email) {
      throw new HttpError(400, ERROR_MESSAGES.VALIDATION.MISSING.EMAIL);
    }
  }
}
