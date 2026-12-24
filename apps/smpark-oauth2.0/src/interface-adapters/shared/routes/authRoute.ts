import { Router } from 'express';

import { TYPES } from '@constants/di';
import { container } from '@infrastructure/configs/inversify';

const loginController = container.get(TYPES.IUserLoginController);
const logoutController = container.get(TYPES.IUserLogoutController);
const registrationController = container.get(TYPES.IUserRegistrationController);
const emailVerificationController = container.get(TYPES.IUserEmailVerificationController);
const authBlockMiddleware = container.get(TYPES.IAuthBlockMiddleware);

const auth = Router();

auth.get('/register', authBlockMiddleware.handle, registrationController.renderRegisterPage);

auth.post('/register', authBlockMiddleware.handle, registrationController.userRegister);

auth.get('/login', authBlockMiddleware.handle, loginController.renderLoginPage);

auth.post('/login', authBlockMiddleware.handle, loginController.userLogin);

auth.post('/logout', logoutController.userLogout);

// 이메일 인증: 메일 링크 처리, 인증 메일 다시 받기
auth.get('/verify-email', emailVerificationController.verifyEmail);
auth.get('/verify-email/resend', emailVerificationController.renderResendPage);
auth.post('/verify-email/resend', emailVerificationController.resendEmail);

export default auth;
