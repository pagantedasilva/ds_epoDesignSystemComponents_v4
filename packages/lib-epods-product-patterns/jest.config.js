const { defaults } = require('jest-config');

const TEST_COMPONENTS_REVIEW = [
  '/src/Components/Aside',
  '/src/Components/Data-tree',
  '/src/Components/Dossier-input',
  '/src/Components/Drag-and-drop',
  '/src/Components/Drag-and-drop-v2',
  '/src/Components/Drag-and-drop-v3',
  '/src/Components/File-number-input',
  '/src/Components/Header',
  '/src/Components/List',
  '/src/Components/PhoneInput',
  '/src/Components/Role-indicator',
  '/src/Components/SessionTabs',
  '/src/Components/SideCanvas',
  '/src/Components/Slider',
  '/src/Components/Time-picker',
  '/src/Components/Typography',
];

/** @type {import('jest').Config} */
const config = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  transform: {
    '^.+\\.(js?)$': 'babel-jest',
  },
  testPathIgnorePatterns: ['/node_modules/', '/lib/', 'test-utils.tsx', ...TEST_COMPONENTS_REVIEW],
  testRegex: '(/test/.*|\\.(test|spec))\\.(ts|tsx|js)$',
  moduleFileExtensions: [...defaults.moduleFileExtensions, 'ts', 'tsx'],
  moduleNameMapper: {
    '^.+\\.(css|less|scss)$': 'ts-jest',
    '\\.(jpg|jpeg|png|gif|eot|otf|webp|ttf|woff|woff2|mp4|webm|wav|mp3|m4a|aac|oga)$':
      '<rootDir>/__mocks__/fileMock.ts',
    '^.+\\.svg$': '<rootDir>/svgTransform.js',
    '^.+\\.(css|less|scss)$': 'identity-obj-proxy',
  },
  setupFilesAfterEnv: ['./setup-jest.js'],
  coveragePathIgnorePatterns: [
    // Config / Mock / Storybook / Misc
    '/*.json/',
    '/*.d.ts',
    '/*.stories.{js,jsx,ts,tsx}',
    '/MockData',
    '/Utilities',
    '/Icons',
    '/Lib',
    '/Themes',
    '/__test__',
    '/base/*.{js,jsx,ts,tsx}',
    '/doc.{js,jsx,ts,tsx}',
    '/exampleData.tsx',
    '/features',
    '/statefulView.{js,jsx,ts,tsx}',
    '/storybook',
    '/styles.{js,jsx,ts,tsx}',
    '/types.{js,jsx,ts,tsx}',
    '/utils.{js,jsx,ts,tsx}',
    '/src/Components/Filter',
    '/src/Components/Patterns',
    '/src/Components/Plugins/index.tsx',
    '/src/Components/index.tsx',
    // PrimeReact components
    '/src/Components/Column-group',
    '/src/Components/Column',
    '/src/Components/Row',
    // Experimental components
    '/src/Components/Accordion',
    '/src/Components/AppSwitcher',
    '/src/Components/Drag-and-drop',
    '/src/Components/Drag-and-drop-v2',
    '/src/Components/Drag-and-drop-v3',
    '/src/Components/DrupalWrapper',
    '/src/Components/Editor',
    '/src/Components/Implode',
    '/src/Components/Item',
    '/src/Components/ItemList',
    // Definition changing
    '/src/Components/History',
    '/src/Components/History-v2',
    '/src/Components/History-v3',
  ],
  reporters: [
    'default',
    [
      '../../node_modules/jest-html-reporter',
      {
        dateFormat: 'dd-mm-yyyy HH:MM:ss',
        outputPath: 'test_results/jest-tests-report.html',
        pageTitle: 'Jest Unit Tests Report',
        sort: 'titleAsc',
      },
    ],
  ],
};

module.exports = config;
