export default {
  displayName: 'smpark-resource',
  preset: '../../jest.preset.js',
  testEnvironment: 'node',
  transform: {
    '^.+\\.[tj]s$': ['ts-jest', { tsconfig: '<rootDir>/tsconfig.spec.json' }],
  },
  // jose 6부터 ESM 전용 패키지라, 테스트(CommonJS)에서 읽을 수 있게 jose만 변환한다
  transformIgnorePatterns: ['node_modules/(?!jose/)'],
  moduleFileExtensions: ['ts', 'js', 'html'],
  coverageDirectory: '../../coverage/apps/smpark-resource',
};
