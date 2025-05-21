module.exports = {
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaVersion: 2018, // Allows for the parsing of modern ECMAScript features
    sourceType: 'module', // Allows for the use of imports
    ecmaFeatures: {
      jsx: true,
    },
  },
  extends: [
    'plugin:jest/recommended',
    'plugin:jest/style',
    'plugin:jest-formatting/recommended',
    'plugin:prettier/recommended',
    'plugin:storybook/recommended',
  ],
  ignorePatterns: [
    '**/coverage',
    '**/lib',
    '**/node_modules',
    '**/*.md',
    '**/.storybook',
    '**/*.eot',
    '**/*.ttf',
    '**/*.woff',
    '**/*.woff2',
    '**/*.html',
    '**/*.svg',
    '**/*.txt',
    '**/*.css',
    '**/*.scss',
    '**/*.ijmap',
    '**/codepoints',
    '**/*.png',
    '**/*.PNG',
    '**/codepoints',
    '**/docs',
    '**/config-files',
    '**/__tests__',
    '**/*.log',
    '**/*.mdx',
    '**/*.scss',
  ],
  rules: {
    // Place to specify ESLint rules. Can be used to overwrite rules specified from the extended configs
    // e.g. "@typescript-eslint/explicit-function-return-type": "off",
    // '@typescript-eslint/no-empty-interface': 'off',
    // '@typescript-eslint/interface-name-prefix': ['error', 'always'],
    // 'react-hooks/rules-of-hooks': 'error',
    // 'react-hooks/exhaustive-deps': 'warn',
    'unused-imports/no-unused-imports': 'error',
  },
  plugins: [
    'react',
    // 'react-hooks',
    '@typescript-eslint',
    // 'jsx-a11y',
    'jest',
    'jest-formatting',
    'unused-imports',
    'prettier', // Leave this as the last plugin!
  ],
};
