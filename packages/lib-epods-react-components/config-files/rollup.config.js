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
			{
				dir: distFolder,
				format: 'cjs',
				name: 'Example',
				sourcemap: true,
			},
		],
		external: external(),
		preserveModules: true, // Important if we want to code split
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
			generatePackageJson({
				baseContents: {
					name: pkg.name,
					version: pkg.version,
					description: pkg.description,
					license: pkg.license,
					private: true,
					sass: `${sassFolder}${pkg.sass}`,
					style: `${pkg.style}`,
				},
			}),
			copy({
				targets: [{ src: 'src/base/', dest: 'lib/' }],
				hook: 'writeBundle',
			}),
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
];
