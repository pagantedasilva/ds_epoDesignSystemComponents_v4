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
    'plugin:sonarjs/recommended-legacy',
  ],
  settings: {
    'import/parsers': {
      '@typescript-eslint/parser': ['.ts', '.tsx'],
    },
    'import/resolver': {
      typescript: {
        project: ['tsconfig.json', 'packages/*/tsconfig.json'],
        noWarnOnMultipleProjects: true,
      },
      node: {
        extensions: ['.ts', '.tsx'],
      },
    },
  },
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

    // Likely bugs
    'sonarjs/no-all-duplicated-branches': 'error',
    'sonarjs/no-element-overwrite': 'error',
    'sonarjs/no-empty-collection': 'error',
    'sonarjs/no-extra-arguments': 'error',
    'sonarjs/no-identical-conditions': 'error',
    'sonarjs/no-identical-expressions': 'error',
    'sonarjs/no-ignored-return': 'error',
    'sonarjs/no-use-of-empty-return-value': 'error',
    'sonarjs/non-existent-operator': 'error',

    // High-severity code smells
    'sonarjs/no-identical-functions': 'error',
    'sonarjs/no-redundant-boolean': 'error',
    'sonarjs/no-redundant-jump': 'error',
    'sonarjs/no-same-line-conditional': 'error',
    'sonarjs/no-unused-collection': 'error',
    'sonarjs/no-collapsible-if': 'error',
    'sonarjs/no-collection-size-mischeck': 'error',
    'sonarjs/no-gratuitous-expressions': 'error',

    'sonarjs/no-duplicate-string': 'error',
    'sonarjs/no-nested-switch': 'error',
    'sonarjs/prefer-immediate-return': 'error',
    'sonarjs/prefer-object-literal': 'error',
    'import/no-cycle': ['warn', { ignoreExternal: true }],
  },
  plugins: [
    'react',
    // 'react-hooks',
    '@typescript-eslint',
    // 'jsx-a11y',
    'jest',
    'jest-formatting',
    'unused-imports',
    'sonarjs',
    'import',
    'prettier', // Leave this as the last plugin!
  ],
};
