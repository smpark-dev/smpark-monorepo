// 모노레포 공통 ESLint 설정(flat config, ESLint 10)
// 각 앱의 eslint.config.mjs가 이 설정을 불러와 앱별 규칙을 더한다.
// 규칙 기준: Nx 권장 + typescript-eslint 권장(버그를 잡는 규칙 위주). 서식은 Prettier가 맡는다.
import nx from '@nx/eslint-plugin';
import prettierRecommended from 'eslint-plugin-prettier/recommended';

export default [
  {
    ignores: [
      '**/dist',
      '**/node_modules',
      '**/.next',
      '**/coverage',
      '**/out-tsc',
      '.nx/**',
      'deploy/legacy-desktop/**',
    ],
  },
  ...nx.configs['flat/base'],
  ...nx.configs['flat/typescript'],
  ...nx.configs['flat/javascript'],
  {
    files: ['**/*.ts', '**/*.tsx', '**/*.js', '**/*.jsx'],
    rules: {
      '@nx/enforce-module-boundaries': [
        'error',
        {
          enforceBuildableLibDependency: true,
          allow: [],
          depConstraints: [{ sourceTag: '*', onlyDependOnLibsWithTags: ['*'] }],
        },
      ],
    },
  },
  // 서식 규칙은 Prettier에 맡기고, 서식과 겹치는 ESLint 규칙은 끈다(맨 마지막에 둔다)
  prettierRecommended,
];
