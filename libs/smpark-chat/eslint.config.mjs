// ESLint 설정 (채팅 라이브러리). space와 같은 React 규칙을 쓰되, Next에만 맞는 규칙은 뺀다
import nextVitals from 'eslint-config-next/core-web-vitals';
import importX from 'eslint-plugin-import-x';

import baseConfig from '../../eslint.config.mjs';

const config = [
  ...baseConfig,
  ...nextVitals,
  {
    files: ['**/*.ts', '**/*.tsx'],
    plugins: { 'import-x': importX },
    rules: {
      'import/order': 'off',
      // Next가 아닌 사이트에도 붙일 수 있어야 해서 next/image를 쓰지 않는다
      '@next/next/no-img-element': 'off',
      '@next/next/no-html-link-for-pages': 'off',
      '@next/next/no-location-assign-relative-destination': 'off',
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
          pathGroupsExcludedImportTypes: ['type'],
          'newlines-between': 'always',
          alphabetize: { order: 'asc', caseInsensitive: true },
        },
      ],
      '@typescript-eslint/no-unused-vars': [
        'warn',
        { varsIgnorePattern: '^_', argsIgnorePattern: '^_' },
      ],
    },
  },
];

export default config;
