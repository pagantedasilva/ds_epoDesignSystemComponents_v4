import commonjs from '@rollup/plugin-commonjs';
import json from '@rollup/plugin-json';
import del from 'rollup-plugin-delete';
import peerDepsExternal from 'rollup-plugin-peer-deps-external';
import postcss from 'rollup-plugin-postcss';
import sass from 'rollup-plugin-sass';
import typescript from 'rollup-plugin-typescript2';

const external = require('@yelo/rollup-node-external');
const clear = require('rollup-plugin-clear');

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
    },
  ],
  external: external(),
  plugins: [
    peerDepsExternal(),
    postcss({
      extract: false,
      modules: true,
      use: ['sass'],
    }),
    commonjs(),
    typescript({
      clean: true,
      useTsconfigDeclarationDir: true,
    }),
    sass({
      insert: true,
    }),
    del({
      targets: '../node_modules',
      hook: 'buildEnd',
    }),
    clear({
      targets: [distFolder], // required, point out which directories should be cleared.
      watch: true, // optional, whether clear the directories when rollup recompile on --watch mode. Default: false
    }),
    json(),
  ],
};
