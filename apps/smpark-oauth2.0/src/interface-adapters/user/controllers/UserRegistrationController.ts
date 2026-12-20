import { Request, Response, NextFunction } from 'express';
import { injectable, inject } from 'inversify';

import { UserRegisterRequestDTO } from '@adapters/user/dtos/UserRegisterRequestDTO';
import RegisterUserUseCase from '@application/user/usecases/RegisterUserUseCase';
import { safeReturnTo } from '@utils/returnTo';
import { authSerialize } from '@utils/serialize';

import type { IUserRegistrationController } from '@adapters/user/interfaces/controllers/IUserRegistrationController';

@injectable()
class UserRegistrationController implements IUserRegistrationController {
  constructor(@inject(RegisterUserUseCase) private registerUserUseCase: RegisterUserUseCase) {}

  renderRegisterPage = (req: Request, res: Response): void => {
    if (req.userId) {
      res.redirect('/oauth/register');
    } else {
      // 앱 로그인 화면에서 왔으면 가입 뒤 그 화면으로 돌려보낸다(검사를 통과한 주소만)
      res.render('auth/register', { returnTo: safeReturnTo(req.query.returnTo) });
    }
  };

  userRegister = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void | Response> => {
    try {
      const registerInfo = new UserRegisterRequestDTO(req.body);
      await this.registerUserUseCase.execute(registerInfo);

      req.body = authSerialize(req.body, ['password', 'passwordConfirm']);

      return res.status(200).send({
        message: '회원가입 성공. 메일로 보낸 링크를 눌러 이메일 인증을 완료해 주세요.',
        redirect: '/login',
      });
    } catch (error) {
      return next(error);
    }
  };
}

export default UserRegistrationController;
