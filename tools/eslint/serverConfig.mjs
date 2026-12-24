// OAuth 서버·리소스 서버가 같이 쓰는 ESLint 설정
// 예전 airbnb 설정에서 "우리가 직접 정한 규칙"만 옮겨 왔다(airbnb는 ESLint 9 이상을 지원하지 않는다).
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { createTypeScriptImportResolver } from 'eslint-import-resolver-typescript';
import importX from 'eslint-plugin-import-x';
import globals from 'globals';

// 이 파일(tools/eslint)에서 두 단계 위 = 모노레포 루트
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '../..');

/**
 * @param {object} options
 * @param {string} options.appDir 앱 폴더 절대 경로(tsconfig로 경로 별칭을 찾는다)
 * @param {Array<{pattern: string, group: string}>} options.pathGroups import 묶음 순서
 */
export const serverConfig = ({ appDir, pathGroups }) => [
  // 서버 앱은 .ts 파일만 검사한다(화면 스크립트·설정 파일·cypress 제외 = 예전과 같은 범위)
  { ignores: ['**/*.js', '**/*.cjs', '**/*.mjs', 'cypress/**'] },
  importX.flatConfigs.recommended,
  importX.flatConfigs.typescript,
  {
    files: ['**/*.ts'],
    languageOptions: {
      globals: { ...globals.node },
    },
    settings: {
      // @domain/*, @services/* 같은 tsconfig 경로 별칭을 import-x가 이해하게 한다
      'import-x/resolver-next': [
        createTypeScriptImportResolver({ project: path.join(appDir, 'tsconfig.json') }),
      ],
    },
    rules: {
      // TypeScript가 이미 검사하는 내용이라 끈다(typescript-eslint 권장). 켜 두면
      // esModuleInterop로 불러오는 CommonJS 패키지(dotenv, winston 등)를 잘못 잡는다
      'import-x/default': 'off',
      'import-x/named': 'off',
      'import-x/namespace': 'off',
      'import-x/no-named-as-default': 'off',
      'import-x/no-named-as-default-member': 'off',
      // import 순서·묶음 정리
      'import-x/order': [
        'warn',
        {
          groups: [
            'builtin',
            'external',
            'internal',
            'parent',
            'sibling',
            'index',
            'object',
            'type',
          ],
          pathGroups,
          pathGroupsExcludedImportTypes: ['type'],
          'newlines-between': 'always',
          alphabetize: { order: 'asc', caseInsensitive: true },
        },
      ],
      // package.json에 없는 패키지를 import하면 오류(루트 package.json 기준)
      'import-x/no-extraneous-dependencies': ['error', { packageDir: [ROOT] }],
      // 상위 폴더 상대 경로(../) 대신 경로 별칭을 쓴다
      'no-restricted-imports': ['error', { patterns: ['../*', '*.test', 'src/legacy/*'] }],
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/array-type': ['error', { default: 'array-simple' }],
      // 안 쓰는 변수는 경고. 일부러 안 쓰는 값은 _로 시작한다
      '@typescript-eslint/no-unused-vars': [
        'warn',
        { varsIgnorePattern: '^_', argsIgnorePattern: '^_' },
      ],
      'no-underscore-dangle': ['warn', { allow: ['__filename', '__dirname'] }],
      // 클래스 메서드 앞뒤는 한 줄 띄운다
      'lines-between-class-members': [
        'error',
        {
          enforce: [
            { blankLine: 'always', prev: 'method', next: '*' },
            { blankLine: 'always', prev: '*', next: 'method' },
          ],
        },
      ],
    },
  },
];
