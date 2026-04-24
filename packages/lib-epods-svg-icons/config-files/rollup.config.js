import commonjs from '@rollup/plugin-commonjs';
import del from 'rollup-plugin-delete';
import image from '@rollup/plugin-image';
import json from '@rollup/plugin-json';
import peerDepsExternal from 'rollup-plugin-peer-deps-external';
import postcss from 'rollup-plugin-postcss';
import sass from 'rollup-plugin-sass';
import typescript from 'rollup-plugin-typescript2';
import { iconsBarrel } from './rollup.barrel.icons.ts';
import { iconsBarrelV3 } from './rollup.barrel.icons.v3.mjs';

const clear = require('rollup-plugin-clear');
const distFolder = 'lib';

export default [
  {
    input: [...iconsBarrel.input],
    output: [
      {
        dir: distFolder,
        format: 'cjs',
        name: 'Example',
        sourcemap: false,
        preserveModules: true,
      },
    ],
    external: ['baseui'],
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
      clear({
        targets: [distFolder],
        watch: true,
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
    plugins: [
      peerDepsExternal(),
      image(),
      commonjs(),
      typescript({
        clean: true,
        check: false, //  skips getCompilerOptionsDiagnostics() where TS6059 is reported. Declarations (.d.ts) are still emitted normally
        cacheRoot: '.rpt2_cache_v3', // gives the v3 entry its own rpt2 cache directory, preventing any state contamination from the v2 entry's ts compilation that runs first in the same process
        useTsconfigDeclarationDir: true,
        tsconfig: 'tsconfig.build.v3.gen.json',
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
