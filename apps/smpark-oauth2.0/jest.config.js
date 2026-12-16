import { pathsToModuleNameMapper } from 'ts-jest';
import { readFileSync } from 'fs';
const fileUrl = new URL('./tsconfig.json', import.meta.url);
const { compilerOptions } = JSON.parse(readFileSync(fileUrl));

const config = {
  preset: 'ts-jest',
  extensionsToTreatAsEsm: ['.ts', '.tsx'],
  moduleNameMapper: {
    // ESM 소스의 상대 경로 import는 '.js'로 끝난다(예: indexRoute.js). 테스트에서는 .ts 원본을 찾도록 확장자를 뗀다.
    '^(\\.{1,2}/.*)\\.js$': '$1',
    ...pathsToModuleNameMapper(compilerOptions.paths, {
      prefix: '<rootDir>',
    }),
  },
  modulePaths: ['<rootDir>'],
  moduleFileExtensions: ['ts', 'tsx', 'js', 'json', 'node'],
  testMatch: [
    '**/tests/unit/**/*.test.+(ts|tsx|js)',
    '**/tests/integration/**/*.test.+(ts|tsx|js)',
  ],
  roots: ['<rootDir>/src'],
  // 테스트 파일보다 먼저: 데코레이터 메타데이터, 테스트용 환경 변수
  setupFiles: ['reflect-metadata', '<rootDir>/src/tests/setup/env.ts'],
  // 전체 테스트 시작 전 한 번: 메모리 MongoDB 실행 파일 미리 받기(동시 다운로드 방지)
  globalSetup: '<rootDir>/src/tests/setup/downloadMongoBinary.ts',
  // 메모리 MongoDB는 첫 실행 때 바이너리를 내려받으므로 넉넉하게 잡는다
  testTimeout: 60000,
  transform: {
    '^.+\\.(ts|tsx)$': [
      'ts-jest',
      {
        // 실행 위치(모노레포 루트)가 아니라 이 앱 폴더 기준으로 찾도록 <rootDir>를 붙인다
        tsconfig: '<rootDir>/tsconfig.spec.json',
        // 소스가 import.meta를 쓰는 ESM이라 ESM 모드로 변환한다
        // (실행 시 node --experimental-vm-modules 필요: project.json의 test 타깃 참고)
        useESM: true,
      },
    ],
  },
};

export default config;
