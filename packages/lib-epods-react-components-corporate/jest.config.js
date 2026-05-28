const { defaults } = require('jest-config');
const tsJestPreset = require('ts-jest/jest-preset');

module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  // Faster coverage collection.
  coverageProvider: 'v8',
  // Prevent worker memory overflow crashes.
  workerIdleMemoryLimit: '512MB',
  // Prevent heavy workers.
  maxWorkers: '50%',
  transform: {
    ...tsJestPreset.transform,
    '^.+\\.jsx?$': 'babel-jest',
  },
  transformIgnorePatterns: ['/node_modules/(?!(.*@chenglou))'],
  testPathIgnorePatterns: ['/node_modules/', '/lib/', '/src/Utilities'],
  testRegex: '(/test/.*|\\.(test|spec))\\.(ts|tsx|js)$',
  moduleFileExtensions: [...defaults.moduleFileExtensions, 'ts', 'tsx'],
  moduleNameMapper: {
    '^.+\\.svg$': '<rootDir>/svgTransform.js',
    '^.+\\.(css|less|scss)$': 'identity-obj-proxy',
    '^src/(.*)$': '<rootDir>/src/$1',
  },
  setupFilesAfterEnv: ['./setup-jest.js'],
  collectCoverageFrom: [
    'src/Components/**',
    /**
     * IGNORED FILES FOR COVERAGE COLLECTION
     */
    '!src/Components/**/*.json',
    '!src/Components/**/*.d.ts',
    '!src/Components/**/*.stories.{js,jsx,ts,tsx}',
    '!src/Components/**/mockData/**',
    '!src/Components/**/mockData.{js,jsx,ts,tsx}',
    '!src/Components/**/__test__/**',
    '!src/Components/**/exampleData.tsx',
    '!src/Components/**/storybook/**',
    '!src/Components/**/styles.{js,jsx,ts,tsx}',
    '!src/Components/**/types.{js,jsx,ts,tsx}',
    '!src/Components/**/utils.{js,jsx,ts,tsx}',
    '!src/Components/index.ts',
    '!src/Components/CorporateHeaderLegacy/**',
  ],
  reporters: [
    'default',
    [
      'jest-html-reporter',
      {
        dateFormat: 'dd-mm-yyyy HH:MM:ss',
        outputPath: 'test_results/jest-tests-report.html',
        pageTitle: 'Jest Unit Tests Report',
        sort: 'titleAsc',
      },
    ],
  ],
};
