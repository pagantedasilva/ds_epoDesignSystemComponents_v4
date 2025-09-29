import commonjs from '@rollup/plugin-commonjs';
import image from '@rollup/plugin-image';
import json from '@rollup/plugin-json';
import typescript from '@rollup/plugin-typescript';
import del from 'rollup-plugin-delete';
import peerDepsExternal from 'rollup-plugin-peer-deps-external';
import postcss from 'rollup-plugin-postcss';
import sass from 'rollup-plugin-sass';
import pkg from '../package.json';
import copy from 'rollup-plugin-copy';
import { barrel } from './rollup.barrel.mjs';

const external = require('@yelo/rollup-node-external');

const clear = require('rollup-plugin-clear');
const distFolder = 'lib';

function createCSS(path, item, cls = false) {
  const _clear = cls
    ? clear({
        targets: [distFolder], // required, point out which directories should be cleared.
        watch: true, // optional, whether clear the directores when rollup recompile on --watch mode. Default: false
      })
    : null;

  return {
    input: 'src/Themes/CssFramework/' + path,
    external: Object.keys(pkg.peerDependencies || {}),
    plugins: [
      postcss({
        load: 'config-files/postcss.config.js',
        extract: item + '.min.css',
        minimize: true,
        use: ['sass'],
        plugins: [],
      }),
      _clear,
    ],
    output: [
      {
        name: pkg.name,
        file: distFolder + '/CSS/' + 'empty.js',
        format: 'umd',
      },
    ],
  };
}

export default () => {
  const neutralStyleSheets = [
    'reset',
    'color-palette',
    'typography',
    'sizing',
    'fontface-neutral',
    'fontface-corporate',
    'fontface-epoicons-full',
    'iconography-full',
    'components',
    'utilities',
  ].map((s) => `node_modules/@epo/epods-react-components/lib/CSS/${s}.min.css`);

  return [
    {
      input: [
        // comented for UMD
        ...barrel.input,
      ],
      //input: 'src/index.tsx', // un-comented for UMD
      output: [
        {
          dir: distFolder,
          format: 'cjs',
          name: 'Example',
          sourcemap: false,
          preserveModules: true,
          preserveModulesRoot: 'src',
        },
        // {
        // 	dir: distFolder,
        // 	format: 'es',
        // 	name: 'Example',
        // 	sourcemap: true,
        // },
      ],
      external: external(), // comented for UMD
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
          tsconfig: './tsconfig.build.json',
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
        copy({
          targets: [
            {
              src: neutralStyleSheets,
              dest: `${distFolder}/CSS/neutral`,
            },
          ],
        }),
      ],
    },
    { ...createCSS('color-palette/index.js', 'color-palette') },
    { ...createCSS('fontface-corporate/index.js', 'fontface-corporate') },
    { ...createCSS('sizing/index.js', 'sizing') },
    { ...createCSS('typography/index.js', 'typography') },
    { ...createCSS('theme-light/index.js', 'theme-light') },
    { ...createCSS('theme-dark/index.js', 'theme-dark') },
    { ...createCSS('components/index.js', 'components') },
    { ...createCSS('grid/index.js', 'grid') },
  ];
};
