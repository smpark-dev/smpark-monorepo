import BaseId from '@domain/shared/value-objects/BaseId';
import BaseScope, { IScope } from '@domain/shared/value-objects/BaseScope';
import Email from '@domain/user/value-objects/Email';
import Name from '@domain/user/value-objects/Name';
import Password from '@domain/user/value-objects/Password';

class User {
  #id: BaseId;
  #name: Name;
  #email: Email;
  #password: Password;

  // 이메일 인증 여부. DB에 값이 없는 기존 사용자는 인증된 것으로 본다(UserMapper 참고).
  #emailVerified: boolean;

  private constructor(
    id: BaseId,
    password: Password,
    name: Name,
    email: Email,
    emailVerified = true,
  ) {
    this.#id = id;
    this.#password = password;
    this.#name = name;
    this.#email = email;
    this.#emailVerified = emailVerified;
  }

  get id(): BaseId {
    return this.#id;
  }

  get password(): Password {
    return this.#password;
  }

  get name(): Name {
    return this.#name;
  }

  get email(): Email {
    return this.#email;
  }

  get isEmailVerified(): boolean {
    return this.#emailVerified;
  }

  changePassword(newPassword: string): void {
    this.#password = new Password(newPassword);
  }

  updateName(newName: Name): void {
    this.#name = newName;
  }

  updateEmail(newEmail: Email): void {
    this.#email = newEmail;
  }

  static create(data: {
    id?: string;
    password?: string;
    name?: string;
    email?: string;
    emailVerified?: boolean;
  }): User {
    return new User(
      BaseId.validate(data.id),
      Password.validate(data.password),
      Name.validate(data.name),
      Email.validate(data.email),
      data.emailVerified ?? true,
    );
  }

  static validateUserId(id?: string): BaseId {
    return BaseId.validate(id);
  }

  static createScope(scope: IScope): BaseScope {
    return BaseScope.validate(scope);
  }

  static credentialsUser(id?: string, password?: string): { id: BaseId; password: Password } {
    return { id: new BaseId(id), password: new Password(password) };
  }
}

export default User;
