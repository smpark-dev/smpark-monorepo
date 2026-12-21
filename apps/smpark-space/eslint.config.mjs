// ESLint 설정 (smpark-space)
// Next 공식 규칙(core-web-vitals + typescript)에 우리가 직접 정한 규칙만 더한다.
// 예전 airbnb 설정은 ESLint 9 이상을 지원하지 않아 뺐다.
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import pluginQuery from '@tanstack/eslint-plugin-query';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import { createTypeScriptImportResolver } from 'eslint-import-resolver-typescript';
import importX from 'eslint-plugin-import-x';

import baseConfig from '../../eslint.config.mjs';

const APP_DIR = path.dirname(fileURLToPath(import.meta.url));
// 이 파일(apps/smpark-space)에서 두 단계 위 = 모노레포 루트
const ROOT = path.join(APP_DIR, '../..');

const config = [
  // next-env.d.ts: Next가 빌드할 때 자동으로 고쳐 쓰는 파일(git에도 안 올라감)
  { ignores: ['.next/**', '**/next-env.d.ts', 'public/**'] },
  ...baseConfig,
  ...nextVitals,
  ...nextTs,
  ...pluginQuery.configs['flat/recommended'],
  // import 순서·의존성 검사는 import-x로 한다.
  // eslint-config-next가 넣는 eslint-plugin-import는 ESLint 10에서 순서 위반을 만나면
  // 고칠 위치를 찾는 함수(getTokenOrCommentAfter)가 없어 린트 전체가 멈춘다. 서버 앱과 같은 플러그인을 쓴다.
  {
    files: ['**/*.ts', '**/*.tsx', '**/*.js', '**/*.jsx'],
    plugins: { 'import-x': importX },
    settings: {
      // @/*, @content/* 같은 tsconfig 경로 별칭을 이해하게 한다
      'import-x/resolver-next': [
        createTypeScriptImportResolver({ project: path.join(APP_DIR, 'tsconfig.json') }),
      ],
    },
    rules: {
      'import/order': 'off',
      'import/no-extraneous-dependencies': 'off',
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
          pathGroups: [
            { pattern: 'react*', group: 'external' },
            { pattern: '@/**', group: 'internal' },
            { pattern: '@content/**', group: 'internal' },
          ],
          pathGroupsExcludedImportTypes: ['type'],
          'newlines-between': 'always',
          alphabetize: { order: 'asc', caseInsensitive: true },
        },
      ],
      // package.json에 없는 패키지를 import하면 오류(루트 package.json 기준)
      'import-x/no-extraneous-dependencies': ['error', { packageDir: [ROOT] }],
    },
  },
  {
    files: ['**/*.ts', '**/*.tsx', '**/*.js', '**/*.jsx'],
    rules: {
      // space는 앱 하나라 Nx 모듈 경계 규칙이 필요 없다(예전과 같음)
      '@nx/enforce-module-boundaries': 'off',
      '@next/next/no-html-link-for-pages': 'off',
      // 컴포넌트는 화살표 함수로 만든다
      'react/function-component-definition': [
        'error',
        { namedComponents: 'arrow-function', unnamedComponents: 'arrow-function' },
      ],
      '@typescript-eslint/no-explicit-any': 'warn',
      // 안 쓰는 변수는 경고. 일부러 안 쓰는 값은 _로 시작한다
      '@typescript-eslint/no-unused-vars': [
        'warn',
        { varsIgnorePattern: '^_', argsIgnorePattern: '^_' },
      ],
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

export default config;
