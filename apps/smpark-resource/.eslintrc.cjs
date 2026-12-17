// ESLint 설정 (smpark-resource)
// VS Code의 ESLint는 파일이 있는 폴더를 기준으로 실행되므로, packageDir·tsconfig 경로를
// 상대 경로('.')로 쓰면 엉뚱한 폴더를 가리켜 "package.json을 찾을 수 없다" 같은 오류가 난다.
// 그래서 이 파일 위치(__dirname)에서 저장소 루트를 계산해 쓴다. (smpark-oauth2.0과 같은 방식)
const path = require('path');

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
                pattern: '*',
                group: 'external',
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
            pathGroupsExcludedImportTypes: ['type'],
            'newlines-between': 'always',
            alphabetize: {
              order: 'asc',
              caseInsensitive: true,
            },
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
