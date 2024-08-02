const { defaults } = require('jest-config');

module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  transform: {
    '^.+\\.(js?)$': 'babel-jest',
  },
  //mapCoverage: true,
  testPathIgnorePatterns: ['/node_modules/', '/lib/', '/src/Utilities'],
  testRegex: '(/test/.*|\\.(test|spec))\\.(ts|tsx|js)$',
  // moduleFileExtensions: ['ts', 'tsx', 'js', 'json'],
  moduleFileExtensions: [...defaults.moduleFileExtensions, 'ts', 'tsx'],
  // testMatch: ['**/__tests__/**/*.(unit|snapshot).test.ts?(x)'],
  // testMatch: ["**/*.steps.js"],
  moduleNameMapper: {
    '^.+\\.(css|less|scss)$': 'ts-jest',
    '\\.(jpg|jpeg|png|gif|eot|otf|webp|ttf|woff|woff2|mp4|webm|wav|mp3|m4a|aac|oga)$':
      '<rootDir>/__mocks__/fileMock.ts',
    '^.+\\.svg$': '<rootDir>/svgTransform.js',
    '^.+\\.(css|less|scss)$': 'identity-obj-proxy',
    '^src/(.*)$': '<rootDir>/src/$1',
  },
  setupFilesAfterEnv: ['<rootDir>setupTests.ts'],
  snapshotSerializers: ['enzyme-to-json/serializer'],
  collectCoverageFrom: [
    'src/Components/**',
    /**
     * IGNORED FILES FOR COVERAGE COLLECTION
     */
    // Config / Mock / Storybook / Misc
    '!src/Components/**/*.json',
    '!src/Components/**/*.d.ts',
    '!src/Components/**/*.stories.{js,jsx,ts,tsx}',
    '!src/Components/**/MockData',
    '!src/Components/**/__test__/**',
    '!src/Components/**/base/*.{js,jsx,ts,tsx}',
    '!src/Components/**/doc.{js,jsx,ts,tsx}',
    '!src/Components/**/exampleData.tsx',
    '!src/Components/**/features/**',
    '!src/Components/**/statefulView.{js,jsx,ts,tsx}',
    '!src/Components/**/storybook/**',
    '!src/Components/**/styles.{js,jsx,ts,tsx}',
    '!src/Components/**/types.{js,jsx,ts,tsx}',
    '!src/Components/**/utils.{js,jsx,ts,tsx}',
    '!src/Components/Examiner/**',
    '!src/Components/Filter/**',
    '!src/Components/Patterns/**',
    '!src/Components/Plugins/**/MockData',
    '!src/Components/Plugins/index.tsx',
    '!src/Components/index.tsx',
    // PrimeReact components
    '!src/Components/Column-group/**',
    '!src/Components/Column/**',
    '!src/Components/Row/**',
    // Experimental components
    '!src/Components/Accordion/**',
    '!src/Components/AppSwitcher/**',
    '!src/Components/Calendar-base/**',
    '!src/Components/Drag-and-drop/**',
    '!src/Components/Drag-and-drop-v2/**',
    '!src/Components/Drag-and-drop-v3/**',
    '!src/Components/DrupalWrapper/**',
    '!src/Components/Editor/**',
    '!src/Components/External-panel/**',
    '!src/Components/Flexlayout/**',
    '!src/Components/Implode/**',
    '!src/Components/Item/**',
    '!src/Components/ItemList/**',
    '!src/Components/Shell/**',
    '!src/Components/Toolbar/**',
    // Legacy components (unmaintained)
    '!src/Components/Numbered-steps/**',
    '!src/Components/Progress-steps/**',
    '!src/Components/SidebarLegacy/**',
    '!src/Components/Step/**',
  ],
  // coverageThreshold: {
  // 	global: {
  // 		//For example, with the following configuration jest will fail if there is less than 80% branch,
  // 		//line, and function coverage, or if there are more than 10 uncovered statements:
  // 		branches: 80,
  // 		functions: 80,
  // 		lines: 80,
  // 		statements: -10,
  // 	},
  // },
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
