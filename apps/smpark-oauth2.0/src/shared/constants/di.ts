/**
 * 의존성 주입(inversify) 이름 목록
 * 예전에는 문자열('IUserRepository')로 등록하고 꺼냈다. 오타가 나도 타입 검사가 못 잡고,
 * 서버를 실행한 뒤에야 "찾을 수 없음" 오류가 났다. 이름을 여기 한 곳에 모으고 타입과 짝지어,
 * 오타는 컴파일할 때 잡히고 container.get이 타입을 알아서 돌려주게 한다.
 *
 * 이름 → 타입은 type import만 쓴다(실행 코드에는 남지 않는다).
 */

import type { IChatSiteController } from '@adapters/clients/interfaces/controllers/IChatSiteController';
import type { IClientsCredentialsController } from '@adapters/clients/interfaces/controllers/IClientsCredentialsController';
import type { IClientsRegistrationController } from '@adapters/clients/interfaces/controllers/IClientsRegistrationController';
import type { IClientsVerifierController } from '@adapters/clients/interfaces/controllers/IClientsVerifierController';
import type { ICodeGenerationController } from '@adapters/code/interfaces/ICodeGenerationController';
import type { ICookieHandler } from '@adapters/shared/handlers/ICookieHandler';
import type { IJwksController } from '@adapters/token/interfaces/IJwksController';
import type { ITokenGenerationController } from '@adapters/token/interfaces/ITokenGenerationController';
import type { IUserAuthorizationController } from '@adapters/user/interfaces/controllers/IUserAuthorizationController';
import type { IUserEmailVerificationController } from '@adapters/user/interfaces/controllers/IUserEmailVerificationController';
import type { IUserInfoController } from '@adapters/user/interfaces/controllers/IUserInfoController';
import type { IUserLoginController } from '@adapters/user/interfaces/controllers/IUserLoginController';
import type { IUserLogoutController } from '@adapters/user/interfaces/controllers/IUserLogoutController';
import type { IUserRegistrationController } from '@adapters/user/interfaces/controllers/IUserRegistrationController';
import type { IClientsRepository } from '@domain/clients/repository/IClientsRepository';
import type { ICodeRepository } from '@domain/code/interfaces/repository/ICodeRepository';
import type { IGrantRepository } from '@domain/grant/interfaces/repository/IGrantRepository';
import type { IArgon2PasswordService } from '@domain/shared/interfaces/services/IArgon2PasswordService';
import type { IChatAlertService } from '@domain/shared/interfaces/services/IChatAlertService';
import type { IEnvService } from '@domain/shared/interfaces/services/IEnvService';
import type { IJsonWebTokenService } from '@domain/shared/interfaces/services/IJsonWebTokenService';
import type { IMailService } from '@domain/shared/interfaces/services/IMailService';
import type { ISecurityLogger } from '@domain/shared/interfaces/services/ISecurityLogger';
import type { IUUIDv4Service } from '@domain/shared/interfaces/services/IUUIDv4Service';
import type { ITokenRedisRepository } from '@domain/token/interfaces/repository/ITokenRedisRepository';
import type { ITokenRepository } from '@domain/token/interfaces/repository/ITokenRepository';
import type { IEmailVerificationRepository } from '@domain/user/interfaces/repository/IEmailVerificationRepository';
import type { ILoginAttemptRepository } from '@domain/user/interfaces/repository/ILoginAttemptRepository';
import type { IUserRepository } from '@domain/user/interfaces/repository/IUserRepository';
import type { EnvConfig } from '@dotenv/env';
import type { IAuthBlockMiddleware } from '@middleware/interfaces/routeMiddleware/IAuthBlockMiddleware';
import type { IAuthenticationMiddleware } from '@middleware/interfaces/routeMiddleware/IAuthenticationMiddleware';
import type { ServiceIdentifier } from 'inversify';

// 같은 이름을 쓰는 곳끼리 같은 값을 갖도록 Symbol.for(이름)을 쓴다
const id = <T>(name: string): ServiceIdentifier<T> => Symbol.for(name);

export const TYPES = {
  IArgon2PasswordService: id<IArgon2PasswordService>('IArgon2PasswordService'),
  IUUIDv4Service: id<IUUIDv4Service>('IUUIDv4Service'),
  IEnvService: id<IEnvService>('IEnvService'),
  IJsonWebTokenService: id<IJsonWebTokenService>('IJsonWebTokenService'),
  IChatAlertService: id<IChatAlertService>('IChatAlertService'),
  IMailService: id<IMailService>('IMailService'),
  ISecurityLogger: id<ISecurityLogger>('ISecurityLogger'),
  ICookieHandler: id<ICookieHandler>('ICookieHandler'),
  env: id<EnvConfig>('env'),
  IClientsRepository: id<IClientsRepository>('IClientsRepository'),
  IEmailVerificationRepository: id<IEmailVerificationRepository>('IEmailVerificationRepository'),
  IGrantRepository: id<IGrantRepository>('IGrantRepository'),
  ICodeRepository: id<ICodeRepository>('ICodeRepository'),
  ITokenRepository: id<ITokenRepository>('ITokenRepository'),
  ITokenRedisRepository: id<ITokenRedisRepository>('ITokenRedisRepository'),
  ILoginAttemptRepository: id<ILoginAttemptRepository>('ILoginAttemptRepository'),
  IUserRepository: id<IUserRepository>('IUserRepository'),
  IClientsCredentialsController: id<IClientsCredentialsController>('IClientsCredentialsController'),
  IClientsRegistrationController: id<IClientsRegistrationController>(
    'IClientsRegistrationController',
  ),
  IChatSiteController: id<IChatSiteController>('IChatSiteController'),
  IClientsVerifierController: id<IClientsVerifierController>('IClientsVerifierController'),
  ICodeGenerationController: id<ICodeGenerationController>('ICodeGenerationController'),
  ITokenGenerationController: id<ITokenGenerationController>('ITokenGenerationController'),
  IJwksController: id<IJwksController>('IJwksController'),
  IUserAuthorizationController: id<IUserAuthorizationController>('IUserAuthorizationController'),
  IUserLoginController: id<IUserLoginController>('IUserLoginController'),
  IUserEmailVerificationController: id<IUserEmailVerificationController>(
    'IUserEmailVerificationController',
  ),
  IUserLogoutController: id<IUserLogoutController>('IUserLogoutController'),
  IUserInfoController: id<IUserInfoController>('IUserInfoController'),
  IUserRegistrationController: id<IUserRegistrationController>('IUserRegistrationController'),
  DbURL: id<string>('DbURL'),
  DbName: id<string>('DbName'),
  RedisURL: id<string>('RedisURL'),
  IAuthBlockMiddleware: id<IAuthBlockMiddleware>('IAuthBlockMiddleware'),
  IAuthenticationMiddleware: id<IAuthenticationMiddleware>('IAuthenticationMiddleware'),
} as const;
