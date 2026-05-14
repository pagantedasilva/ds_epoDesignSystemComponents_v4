import commonjs from '@rollup/plugin-commonjs';
import json from '@rollup/plugin-json';
import del from 'rollup-plugin-delete';
import peerDepsExternal from 'rollup-plugin-peer-deps-external';
import postcss from 'rollup-plugin-postcss';
import sass from 'rollup-plugin-sass';
import typescript from '@rollup/plugin-typescript';

import { isExternal } from '../../config/rollup.externals.mjs';

const distFolder = 'lib';

export default {
  input: ['src/Components/Editor/index.tsx'],
  output: [
    {
      dir: distFolder,
      format: 'cjs',
      sourcemap: true,
      name: 'react-lib',
      preserveModules: true,
      preserveModulesRoot: 'src/Components/Editor',
    },
  ],
  external: isExternal,
  plugins: [
    peerDepsExternal(),
    postcss({
      extract: false,
      modules: true,
      use: ['sass'],
    }),
    commonjs(),
    typescript({
      tsconfig: './tsconfig.json',
      outDir: distFolder,
      declaration: true,
      declarationDir: distFolder,
      rootDir: 'src',
    }),
    sass({
      insert: true,
    }),
    del({
      targets: [distFolder],
      hook: 'buildStart',
    }),
    json(),
  ],
};
