import commonjs from '@rollup/plugin-commonjs';
import image from '@rollup/plugin-image';
import json from '@rollup/plugin-json';
import del from 'rollup-plugin-delete';
import postcss from 'rollup-plugin-postcss';
import sass from 'rollup-plugin-sass';
import typescript from '@rollup/plugin-typescript';
import { iconsBarrel } from './rollup.barrel.icons.mjs';
import { iconsBarrelV3 } from './rollup.barrel.icons.v3.mjs';
import { isExternal } from '../../../config/rollup.externals.mjs';

const distFolder = 'lib';

export default [
  {
    input: ['src/index.ts', ...iconsBarrel.input],
    treeshake: false,
    output: [
      {
        dir: distFolder,
        format: 'cjs',
        name: 'Example',
        sourcemap: true,
        preserveModules: true,
        preserveModulesRoot: 'src',
        esModule: true,
        interop: 'compat',
      },
    ],
    external: isExternal,
    plugins: [
      postcss({
        extract: false,
        modules: true,
        use: ['sass'],
      }),
      image(),
      commonjs(),
      typescript({
        tsconfig: './tsconfig.json',
        outDir: distFolder,
        declaration: true,
        declarationDir: distFolder,
        rootDir: 'src',
        compilerOptions: {
          sourceMap: true,
        },
      }),
      sass({
        insert: true,
      }),
      del({
        targets: [distFolder],
        hook: 'buildStart',
        runOnce: true,
      }),
      json(),
    ],
  },
  {
    input: [...iconsBarrelV3.input],
    output: [
      {
        dir: `${distFolder}/Icons-v3`,
        format: 'esm',
        sourcemap: false,
        preserveModules: true,
        preserveModulesRoot: 'src/Icons-v3/generated',
      },
    ],
    external: isExternal,
    plugins: [
      image(),
      commonjs(),
      typescript({
        tsconfig: 'tsconfig.build.v3.gen.json',
        compilerOptions: {
          outDir: `${distFolder}/Icons-v3`,
        },
      }),
      sass({
        insert: false,
      }),
      del({
        targets: `${distFolder}/Icons-v3/generated`,
        hook: 'buildEnd',
      }),
      json(),
    ],
  },
];
