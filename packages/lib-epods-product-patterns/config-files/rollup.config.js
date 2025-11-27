import commonjs from '@rollup/plugin-commonjs';
import image from '@rollup/plugin-image';
import json from '@rollup/plugin-json';
import del from 'rollup-plugin-delete';
import peerDepsExternal from 'rollup-plugin-peer-deps-external';
import postcss from 'rollup-plugin-postcss';
import sass from 'rollup-plugin-sass';
import typescript from 'rollup-plugin-typescript2';
import { barrel } from './rollup.barrel.ts';

var external = require('@yelo/rollup-node-external');
const clear = require('rollup-plugin-clear');
const distFolder = 'lib';

export default [
  //*
  {
    input: [...barrel.input],
    output: [
      {
        dir: distFolder,
        format: 'cjs',
        sourcemap: false,
        preserveModules: true,
        preserveModulesRoot: 'src',
      },
    ],
    external: external(),
    preserveModules: true,
    plugins: [
      peerDepsExternal(),
      postcss({
        extract: false,
        modules: true,
        use: ['sass'],
      }),
      image(),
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
        targets: [distFolder],
        watch: true,
      }),
      json(),
    ],
  },
];
