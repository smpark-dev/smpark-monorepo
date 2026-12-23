module.exports = {
  displayName: 'smpark-chat',
  preset: '../../jest.preset.js',
  // 핵심(core)만 단위 테스트한다. 화면은 space의 화면 테스트(e2e)가 실제 브라우저로 본다
  testEnvironment: 'node',
  transform: {
    '^.+\\.[tj]sx?$': ['ts-jest', { tsconfig: '<rootDir>/tsconfig.spec.json' }],
  },
  coverageDirectory: '../../coverage/libs/smpark-chat',
};
