import fs from 'fs';
import { barrel } from '../config-files/rollup.barrel.mjs';

const config = {
  extends: '../../tsconfig.json',
  compilerOptions: {
    rootDir: 'src',
    declaration: true,
    declarationDir: 'lib',
    // "target": "es6",
    target: 'es5',
    // "lib": ["dom", "dom.iterable", "esnext"],
    lib: ['esnext', 'dom'],
    sourceMap: true,
    allowJs: true,
    skipLibCheck: true,
    esModuleInterop: true,
    downlevelIteration: true,
    allowSyntheticDefaultImports: true,
    strict: true,
    forceConsistentCasingInFileNames: false,
    module: 'esnext',
    moduleResolution: 'node',
    resolveJsonModule: true,
    isolatedModules: true,
    noEmit: true,
    jsx: 'react',
    // "noImplicitAny": false,
    // extra configuration when using TypeScript in the project
    baseUrl: './',
  },
  include: barrel.input,
  exclude: [
    'src/**/storybook',
    'src/**/__test__',
    'src/Pages',
    'src/**/Storybook',
    'node_modules',
  ],
};

fs.writeFileSync('./tsconfig.build.json', JSON.stringify(config, null, 2));
