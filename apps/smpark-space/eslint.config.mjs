// ESLint 설정 (smpark-space)
// Next 공식 규칙(core-web-vitals + typescript)에 우리가 직접 정한 규칙만 더한다.
// 예전 airbnb 설정은 ESLint 9 이상을 지원하지 않아 뺐다.
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import pluginQuery from '@tanstack/eslint-plugin-query';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

import baseConfig from '../../eslint.config.mjs';

// 이 파일(apps/smpark-space)에서 두 단계 위 = 모노레포 루트
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '../..');

const config = [
  // next-env.d.ts: Next가 빌드할 때 자동으로 고쳐 쓰는 파일(git에도 안 올라감)
  { ignores: ['.next/**', '**/next-env.d.ts', 'public/**'] },
  ...baseConfig,
  ...nextVitals,
  ...nextTs,
  ...pluginQuery.configs['flat/recommended'],
  {
    files: ['**/*.ts', '**/*.tsx', '**/*.js', '**/*.jsx'],
    rules: {
      // space는 앱 하나라 Nx 모듈 경계 규칙이 필요 없다(예전과 같음)
      '@nx/enforce-module-boundaries': 'off',
      '@next/next/no-html-link-for-pages': 'off',
      // import 순서·묶음 정리
      'import/order': [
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
            { pattern: '*/*', group: 'external' },
            { pattern: '*', group: 'external' },
            { pattern: '@/**', group: 'internal' },
          ],
          pathGroupsExcludedImportTypes: ['type'],
          'newlines-between': 'always',
          alphabetize: { order: 'asc', caseInsensitive: true },
        },
      ],
      // package.json에 없는 패키지를 import하면 오류(루트 package.json 기준)
      'import/no-extraneous-dependencies': ['error', { packageDir: [ROOT] }],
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
