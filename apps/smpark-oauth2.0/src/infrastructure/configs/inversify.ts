import { Container } from 'inversify';

import ClientsCredentialsController from '@adapters/clients/controllers/ClientsCredentialsController';
import ClientsRegistrationController from '@adapters/clients/controllers/ClientsRegistrationController';
import ClientsVerifierController from '@adapters/clients/controllers/ClientsVerifierController';
import CodeGenerationController from '@adapters/code/controllers/CodeGenerationController';
import JwksController from '@adapters/token/controllers/JwksController';
import TokenGenerationController from '@adapters/token/controllers/TokenGenerationController';
import UserAuthorizationController from '@adapters/user/controllers/UserAuthorizationController';
import UserEmailVerificationController from '@adapters/user/controllers/UserEmailVerificationController';
import UserLoginController from '@adapters/user/controllers/UserLoginController';
import UserLogoutController from '@adapters/user/controllers/UserLogoutController';
import UserRegistrationController from '@adapters/user/controllers/UserRegistrationController';
import CompareScopeUseCase from '@application/clients/usecases/CompareScopeUseCase';
import GenerateClientCredentialsUseCase from '@application/clients/usecases/GenerateClientCredentialsUseCase';
import GetMyClientUseCase from '@application/clients/usecases/GetMyClientUseCase';
import SaveClientUseCase from '@application/clients/usecases/SaveClientUseCase';
import VerifyAuthorizationRequestUseCase from '@application/clients/usecases/VerifyAuthorizationRequestUseCase';
import IssueAuthorizationCodeUseCase from '@application/code/usecases/IssueAuthorizationCodeUseCase';
import LoginTokenIssuer from '@application/token/services/LoginTokenIssuer';
import CheckLoginTokenUseCase from '@application/token/usecases/CheckLoginTokenUseCase';
import IssueTokenUseCase from '@application/token/usecases/IssueTokenUseCase';
import RevokeTokenUseCase from '@application/token/usecases/RevokeTokenUseCase';
import EmailVerificationSender from '@application/user/services/EmailVerificationSender';
import LoginUserUseCase from '@application/user/usecases/LoginUserUseCase';
import LogoutUserUseCase from '@application/user/usecases/LogoutUserUseCase';
import RegisterUserUseCase from '@application/user/usecases/RegisterUserUseCase';
import ResendVerificationEmailUseCase from '@application/user/usecases/ResendVerificationEmailUseCase';
import SaveAgreedScopeUseCase from '@application/user/usecases/SaveAgreedScopeUseCase';
import VerifyEmailUseCase from '@application/user/usecases/VerifyEmailUseCase';
import env from '@infrastructure/configs/env';
import MongoDB from '@infrastructure/database/MongoDB';
import Redis from '@infrastructure/database/Redis';
import CookieHandler from '@infrastructure/handlers/CookieHandler';
import ClientsRepository from '@infrastructure/repository/ClientsRepository';
import CodeRepository from '@infrastructure/repository/CodeRepository';
import EmailVerificationRepository from '@infrastructure/repository/EmailVerificationRepository';
import GrantRepository from '@infrastructure/repository/GrantRepository';
import LoginAttemptRedisRepository from '@infrastructure/repository/LoginAttemptRedisRepository';
import TokenRedisRepository from '@infrastructure/repository/TokenRedisRepository';
import TokenRepository from '@infrastructure/repository/TokenRepository';
import UserRepository from '@infrastructure/repository/UserRepository';
import Argon2PasswordService from '@infrastructure/services/Argon2PasswordService';
import EnvService from '@infrastructure/services/EnvService';
import UUIDv4Service from '@infrastructure/services/IUUIDv4Service';
import JsonWebTokenService from '@infrastructure/services/JsonWebTokenService';
import NodemailerMailService from '@infrastructure/services/NodemailerMailService';
import WinstonSecurityLogger from '@infrastructure/services/WinstonSecurityLogger';
import AuthBlockMiddleware from '@middleware/routeMiddleware/AuthBlockMiddleware';
import AuthenticationMiddleware from '@middleware/routeMiddleware/AuthenticationMiddleware';

const container = new Container();

const registerInfraServiceDependencies = (): void => {
  container.bind('IArgon2PasswordService').to(Argon2PasswordService);
  container.bind('IEnvService').to(EnvService);
  container.bind('IJsonWebTokenService').to(JsonWebTokenService);
  container.bind('IMailService').to(NodemailerMailService).inSingletonScope();
  container.bind('ISecurityLogger').to(WinstonSecurityLogger).inSingletonScope();
  container.bind('IUUIDv4Service').to(UUIDv4Service);
  container.bind('ICookieHandler').to(CookieHandler);
  container.bind('env').toConstantValue(env);
};

const registerRepositoryDependencies = (): void => {
  // clients
  container.bind('IClientsRepository').to(ClientsRepository);
  container.bind('IEmailVerificationRepository').to(EmailVerificationRepository);
  container.bind('IGrantRepository').to(GrantRepository);
  // code
  container.bind('ICodeRepository').to(CodeRepository);
  // token
  container.bind('ITokenRepository').to(TokenRepository);
  container.bind('ITokenRedisRepository').to(TokenRedisRepository);
  container.bind('ILoginAttemptRepository').to(LoginAttemptRedisRepository);
  // user
  container.bind('IUserRepository').to(UserRepository);
};

const registerUseCaseDependencies = (): void => {
  // clients
  container.bind(GenerateClientCredentialsUseCase).toSelf();
  container.bind(GetMyClientUseCase).toSelf();
  container.bind(SaveClientUseCase).toSelf();
  container.bind(VerifyAuthorizationRequestUseCase).toSelf();
  container.bind(CompareScopeUseCase).toSelf();

  // code
  container.bind(IssueAuthorizationCodeUseCase).toSelf();

  // token
  container.bind(IssueTokenUseCase).toSelf();
  container.bind(RevokeTokenUseCase).toSelf();
  container.bind(LogoutUserUseCase).toSelf();
  container.bind(CheckLoginTokenUseCase).toSelf();
  container.bind(LoginTokenIssuer).toSelf();

  // user: 인터페이스 없이 클래스로 등록한다(구현이 하나뿐이고 바꿔 끼울 일이 없다)
  container.bind(RegisterUserUseCase).toSelf();
  // 가짜 해시를 한 번만 만들도록 하나의 인스턴스를 공유한다
  container.bind(LoginUserUseCase).toSelf().inSingletonScope();
  container.bind(SaveAgreedScopeUseCase).toSelf();
  container.bind(VerifyEmailUseCase).toSelf();
  container.bind(ResendVerificationEmailUseCase).toSelf();
  container.bind(EmailVerificationSender).toSelf();
  // clients
  // code
  // token
  // user
};

const registerControllerDependencies = (): void => {
  // clients
  container.bind('IClientsCredentialsController').to(ClientsCredentialsController);
  container.bind('IClientsRegistrationController').to(ClientsRegistrationController);
  container.bind('IClientsVerifierController').to(ClientsVerifierController);
  // code
  container.bind('ICodeGenerationController').to(CodeGenerationController);
  // token
  container.bind('ITokenGenerationController').to(TokenGenerationController);
  container.bind('IJwksController').to(JwksController);
  // user
  container.bind('IUserAuthorizationController').to(UserAuthorizationController);
  container.bind('IUserLoginController').to(UserLoginController);
  container.bind('IUserEmailVerificationController').to(UserEmailVerificationController);
  container.bind('IUserLogoutController').to(UserLogoutController);
  container.bind('IUserRegistrationController').to(UserRegistrationController);
};

const registerMongoDependencies = (dbURL: string, dbName: string): void => {
  container.bind('DbURL').toConstantValue(dbURL);
  container.bind('DbName').toConstantValue(dbName);
  container.bind(MongoDB).toSelf().inSingletonScope();
};

const registerRedisDependencies = (redisURL: string): void => {
  container.bind('RedisURL').toConstantValue(redisURL);
  container.bind(Redis).toSelf().inSingletonScope();
};

const registerEnvDependencies = (): void => {};

const registerMiddlewareDependencies = (): void => {
  container.bind('IAuthBlockMiddleware').to(AuthBlockMiddleware);
  container.bind('IAuthenticationMiddleware').to(AuthenticationMiddleware);
};

const registerAllDependencies = (dbURL: string, dbName: string, redisURL: string): void => {
  registerControllerDependencies();
  registerEnvDependencies();
  registerMiddlewareDependencies();
  registerMongoDependencies(dbURL, dbName);
  registerRedisDependencies(redisURL);
  registerRepositoryDependencies();
  registerInfraServiceDependencies();
  registerUseCaseDependencies();
};

export { container, registerAllDependencies };
