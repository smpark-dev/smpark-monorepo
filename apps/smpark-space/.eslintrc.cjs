// ESLint 설정 (smpark-space)
// VS Code의 ESLint는 파일이 있는 폴더를 기준으로 실행되므로, packageDir·tsconfig 경로를
// 상대 경로('.')로 쓰면 엉뚱한 폴더를 가리켜 "package.json을 찾을 수 없다" 같은 오류가 난다.
// 그래서 이 파일 위치(__dirname)에서 저장소 루트를 계산해 쓴다. (smpark-oauth2.0과 같은 방식)
const path = require('path');

const ROOT = path.join(__dirname, '../..');

module.exports = {
  plugins: ['@typescript-eslint', 'react', 'import', '@tanstack/query'],
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:import/typescript',
    'airbnb',
    'airbnb-typescript',
    'plugin:react/recommended',
    'plugin:@nx/react-typescript',
    'next',
    'next/core-web-vitals',
    'plugin:@tanstack/query/recommended',
    '../../.eslintrc.json',
  ],
  // next-env.d.ts: Next가 빌드할 때 자동으로 고쳐 쓰는 파일(git에도 안 올라감)
  ignorePatterns: ['!**/*', '.next/**/*', 'next-env.d.ts'],
  env: {
    browser: true,
    node: true,
    es2021: true,
  },
  overrides: [
    {
      files: ['*.ts', '*.tsx', '*.js', '*.jsx'],
      parserOptions: {
        ecmaVersion: 2021,
        sourceType: 'module',
        project: ['tsconfig.base.json'],
        tsconfigRootDir: ROOT,
      },
      settings: {
        react: {
          version: 'detect',
        },
      },
      rules: {
        'react/require-default-props': 'off',
        'no-restricted-exports': [
          'error',
          {
            restrictedNamedExports: [],
          },
        ],
        'import/prefer-default-export': 'off',
        '@next/next/no-html-link-for-pages': 'off',
        'import/extensions': [
          'error',
          'never',
          {
            css: 'always',
            svg: 'always',
            webp: 'always',
            png: 'always',
          },
        ],
        'react/jsx-uses-react': 'off',
        'react/react-in-jsx-scope': 'off',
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
                group: 'external',
              },
              {
                pattern: '*/*',
                group: 'external',
              },
              {
                pattern: '*',
                group: 'external',
              },
              {
                pattern: '@/**',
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
      files: ['*.ts', '*.tsx'],
      parser: '@typescript-eslint/parser',
      rules: {
        'import/no-extraneous-dependencies': [
          'error',
          {
            packageDir: [ROOT],
          },
        ],
        '@nx/enforce-module-boundaries': 'off',
        'max-classes-per-file': 'off',
        'react/jsx-uses-react': 'off',
        'react/react-in-jsx-scope': 'off',
        '@typescript-eslint/no-unused-vars': [
          'warn',
          {
            varsIgnorePattern: '^_',
            argsIgnorePattern: '^_',
          },
        ],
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
        '@typescript-eslint/no-explicit-any': 'warn',
        'react/jsx-props-no-spreading': 'off',
        'react/function-component-definition': [
          'error',
          {
            namedComponents: 'arrow-function',
            unnamedComponents: 'arrow-function',
          },
        ],
      },
    },
  ],
};
