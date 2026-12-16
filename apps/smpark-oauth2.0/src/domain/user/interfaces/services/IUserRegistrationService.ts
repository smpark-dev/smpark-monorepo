import User from '@domain/user/entities/User';

export interface IUserRegister {
  id?: string;
  password?: string;
  name?: string;
  email?: string;
}

export interface IUserRegistrationService {
  registerUser(userRegisterRequest: IUserRegister): Promise<User>;
}
