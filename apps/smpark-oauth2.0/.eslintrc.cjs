const path = require('path');

/**
 * ESLint 설정 (JS 파일인 이유)
 * 경로 옵션을 "ESLint를 실행한 위치"가 아니라 "이 설정 파일의 위치" 기준으로 고정하기 위해서다.
 * JSON(.eslintrc.json)에서는 "."이 실행 위치를 뜻해서, 터미널(루트 실행)과
 * VS Code(파일 폴더 기준 실행)의 결과가 달랐다.
 */
// 이 파일(apps/smpark-oauth2.0)에서 두 단계 위 = 모노레포 루트
const ROOT = path.join(__dirname, '../..');

module.exports = {
  plugins: ['@typescript-eslint', 'import'],
  extends: [
    'eslint:recommended',
    'airbnb-base',
    'airbnb-typescript/base',
    'plugin:import/typescript',
    'plugin:@typescript-eslint/recommended',
    '../../.eslintrc.json',
  ],
  ignorePatterns: ['!**/*'],
  env: {
    browser: true,
    node: true,
    es2021: true,
  },
  overrides: [
    {
      files: ['*.js', '*.ts'],
      rules: {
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
              {
                pattern: 'react*',
                group: 'builtin',
              },
              {
                pattern: '@/**',
                group: 'internal',
              },
              {
                pattern: '@*/**',
                group: 'internal',
              },
            ],
            'newlines-between': 'always',
            alphabetize: {
              order: 'asc',
              caseInsensitive: true,
            },
            pathGroupsExcludedImportTypes: ['type'],
          },
        ],
      },
    },
    {
      files: ['*.js'],
      rules: {
        'no-console': 'warn',
        'no-multiple-empty-lines': [
          'error',
          {
            max: 1,
          },
        ],
        'arrow-spacing': [
          'error',
          {
            before: true,
            after: true,
          },
        ],
      },
    },
    {
      files: ['*.ts'],
      parser: '@typescript-eslint/parser',
      parserOptions: {
        ecmaVersion: 2021,
        sourceType: 'module',
        project: ['tsconfig.base.json'],
        tsconfigRootDir: ROOT,
      },
      rules: {
        'import/no-extraneous-dependencies': [
          'error',
          {
            packageDir: [ROOT],
          },
        ],
        '@typescript-eslint/no-explicit-any': 'warn',
        '@typescript-eslint/array-type': [
          'error',
          {
            default: 'array-simple',
          },
        ],
        'no-restricted-imports': [
          'error',
          {
            patterns: ['../*', '*.test', 'src/legacy/*'],
          },
        ],
        '@typescript-eslint/no-unused-vars': [
          'warn',
          {
            varsIgnorePattern: '^_',
            argsIgnorePattern: '^_',
          },
        ],
        'no-underscore-dangle': [
          'warn',
          {
            allow: ['__filename', '__dirname'],
          },
        ],
        '@typescript-eslint/naming-convention': 'off',
        '@typescript-eslint/lines-between-class-members': [
          'error',
          {
            enforce: [
              {
                blankLine: 'always',
                prev: 'method',
                next: '*',
              },
              {
                blankLine: 'always',
                prev: '*',
                next: 'method',
              },
            ],
          },
        ],
        'class-methods-use-this': 'off',
        'consistent-return': 'off',
        'max-classes-per-file': 'off',
        'import/prefer-default-export': 'off',
        'no-console': 'off',
      },
    },
  ],
};
