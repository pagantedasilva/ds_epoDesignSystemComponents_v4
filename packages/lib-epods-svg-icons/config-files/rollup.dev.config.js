import peerDepsExternal from 'rollup-plugin-peer-deps-external';
import commonjs from '@rollup/plugin-commonjs';
import postcss from 'rollup-plugin-postcss';
import typescript from 'rollup-plugin-typescript2';
import sass from 'rollup-plugin-sass';
import del from 'rollup-plugin-delete';
import { barrel } from './rollup.barrel.ts';
import json from '@rollup/plugin-json';
import pkg from '../package.json';

var external = require('@yelo/rollup-node-external');
const clear = require('rollup-plugin-clear');
const distFolder = 'lib';

export default [
  {
    ...barrel,
    output: [
      /* {
				dir: distFolder,
				format: 'cjs',
				name: 'Example',
				sourcemap: true,
			}, */
      {
        dir: distFolder,
        format: 'es',
        name: 'Example',
        sourcemap: true,
        preserveModules: true, // Important if we want to code split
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
        watch: true, // optional, whether clear the directores when rollup recompile on --watch mode. Default: false
      }),
      json(),
    ],
  },
  {
    input: 'src/Themes/CssFramework/base/index.js',
    external: Object.keys(pkg.peerDependencies || {}),
    plugins: [
      postcss({
        load: 'config-files/postcss.config.js',
        extract: `lib/CSS/base.min.css`,
        minimize: false,
        use: ['sass'],
        plugins: [],
      }),
    ],
    output: [
      {
        name: pkg.name,
        file: distFolder + 'CSS/base.js',
        format: 'umd',
      },
    ],
  },
  {
    input: 'src/Themes/CssFramework/baseDark/index.js',
    external: Object.keys(pkg.peerDependencies || {}),
    plugins: [
      postcss({
        load: 'config-files/postcss.config.js',
        extract: `lib/CSS/base-dark.min.css`,
        minimize: false,
        use: ['sass'],
        plugins: [],
      }),
    ],
    output: [
      {
        name: pkg.name,
        file: distFolder + 'CSS/baseDark.js',
        format: 'umd',
      },
    ],
  },
  {
    input: 'src/Themes/CssFramework/components/index.js',
    external: Object.keys(pkg.peerDependencies || {}),
    plugins: [
      postcss({
        load: 'config-files/postcss.config.js',
        extract: `lib/CSS/components.min.css`,
        minimize: false,
        use: ['sass'],
        plugins: [],
      }),
    ],
    output: [
      {
        name: pkg.name,
        file: distFolder + 'CSS/components.js',
        format: 'umd',
      },
    ],
  },
  {
    input: 'src/Themes/CssFramework/components/sass/components/common/index.js',
    external: Object.keys(pkg.peerDependencies || {}),
    plugins: [
      postcss({
        load: 'config-files/postcss.config.js',
        extract: `lib/CSS/common.min.css`,
        minimize: false,
        use: ['sass'],
        plugins: [],
      }),
    ],
    output: [
      {
        name: pkg.name,
        file: distFolder + 'CSS/common.js',
        format: 'umd',
      },
    ],
  },
  {
    input: 'src/Themes/CssFramework/components/sass/components/primereact/index.js',
    external: Object.keys(pkg.peerDependencies || {}),
    plugins: [
      postcss({
        load: 'config-files/postcss.config.js',
        extract: `lib/CSS/primereact.min.css`,
        minimize: false,
        use: ['sass'],
        plugins: [],
      }),
    ],
    output: [
      {
        name: pkg.name,
        file: distFolder + 'CSS/primereact.js',
        format: 'umd',
      },
    ],
  },
  {
    input: 'src/Themes/CssFramework/layout/index.js',
    external: Object.keys(pkg.peerDependencies || {}),
    plugins: [
      postcss({
        load: 'config-files/postcss.config.js',
        extract: `lib/CSS/layout.min.css`,
        minimize: false,
        use: ['sass'],
        plugins: [],
      }),
    ],
    output: [
      {
        name: pkg.name,
        file: distFolder + 'CSS/layout.js',
        format: 'umd',
      },
    ],
  },
  {
    input: 'src/Themes/CssFramework/typography/index.js',
    external: Object.keys(pkg.peerDependencies || {}),
    plugins: [
      postcss({
        load: 'config-files/postcss.config.js',
        extract: `lib/CSS/typography.min.css`,
        minimize: false,
        use: ['sass'],
        plugins: [],
      }),
    ],
    output: [
      {
        name: pkg.name,
        file: distFolder + 'CSS/typography.js',
        format: 'umd',
      },
    ],
  },
  /* {
		input: 'src/Themes/CssFramework/typography/sass/essentials.scss',
		external: Object.keys(pkg.peerDependencies || {}),
		plugins: [
			postcss({
				load: 'config-files/postcss.config.js',
				extract: `lib/CSS/icons.essentials.min.css`,
				minimize: false,
				use: ['sass'],
				plugins: [],
			}),
		],
		output: [
			{
				name: pkg.name,
				file: distFolder + 'CSS/iconsEssentials.js',
				format: 'umd',
			},
		],
	}, */
  {
    input: 'src/Themes/CssFramework/utilities/index.js',
    external: Object.keys(pkg.peerDependencies || {}),
    plugins: [
      postcss({
        load: 'config-files/postcss.config.js',
        extract: `lib/CSS/utilities.min.css`,
        minimize: false,
        use: ['sass'],
        plugins: [],
      }),
    ],
    output: [
      {
        name: pkg.name,
        file: distFolder + 'CSS/utilities.js',
        format: 'umd',
      },
    ],
  },
];
