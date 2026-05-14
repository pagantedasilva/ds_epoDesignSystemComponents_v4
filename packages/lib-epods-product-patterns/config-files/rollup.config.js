import commonjs from '@rollup/plugin-commonjs';
import image from '@rollup/plugin-image';
import json from '@rollup/plugin-json';
import del from 'rollup-plugin-delete';
import peerDepsExternal from 'rollup-plugin-peer-deps-external';
import postcss from 'rollup-plugin-postcss';
import sass from 'rollup-plugin-sass';
import typescript from '@rollup/plugin-typescript';
import { isExternal } from '../../../config/rollup.externals.mjs';
import { barrel } from './rollup.barrel.mjs';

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
        interop: 'compat',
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
      image(),
      commonjs({
        requireReturnsDefault: 'auto',
      }),
      typescript({
        tsconfig: './tsconfig.json',
        outDir: 'lib',
        declaration: true,
        declarationDir: 'lib',
        rootDir: 'src',
      }),
      sass({
        insert: true,
      }),
      del({
        targets: '../node_modules',
        hook: 'buildEnd',
      }),
      del({
        targets: [distFolder],
        hook: 'buildStart',
      }),
      json(),
    ],
  },
];
