import peerDepsExternal from 'rollup-plugin-peer-deps-external';
import commonjs from '@rollup/plugin-commonjs';
import postcss from 'rollup-plugin-postcss';
import typescript from 'rollup-plugin-typescript2';
import sass from 'rollup-plugin-sass';
// import copy from 'rollup-plugin-copy';
import del from 'rollup-plugin-delete';
import { barrel } from './rollup.barrel.ts';
import { externals } from './rollup.externals.ts';
import pkg from './package.json';
import rootPkg from './../../package.json';
import json from 'rollup-plugin-json';
var external = require('@yelo/rollup-node-external');

const clear = require('rollup-plugin-clear');
const distFolder = 'lib';

export default {
	...barrel,
	output: [
		/* 
		Different configuratons, ony one can be activated.
		{
			dir: 'lib_A',
			format: 'umd',
			name: 'Example',
		},*/
		{
			dir: distFolder,
			format: 'cjs',
			name: 'Example',
			sourcemap: true,
		},
		/* {
			dir: distFolder,
			format: 'es',
			name: 'Example',
			sourcemap: true,
		}, */
	],
	//external: externals,
	external: external(),
	// external: [
	// 	...Object.keys(pkg.dependencies),
	// 	...Object.keys(rootPkg.dependencies),
	// 	...Object.keys(rootPkg.devDependencies),
	// ],
	preserveModules: true, // Important if we want to code split
	plugins: [
		// require('rollup-plugin-node-resolve')(),
		peerDepsExternal(),
		postcss({
			extract: false,
			modules: false,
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
		// copy({
		// 	targets: [
		// 		{
		// 			src: 'src/variables.scss',
		// 			dest: distFolder,
		// 			rename: 'variables.scss',
		// 		},
		// 		{
		// 			src: 'src/typography.scss',
		// 			dest: distFolder,
		// 			rename: 'typography.scss',
		// 		},
		// 	],
		// }),
		// import node-resolve plugin
		clear({
			targets: [distFolder], // required, point out which directories should be cleared.
			watch: true, // optional, whether clear the directores when rollup recompile on --watch mode. Default: false
		}),
		json({
			// All JSON files will be parsed by default,
			// but you can also specifically include/exclude files
			include: 'node_modules/**',
			exclude: [ 'node_modules/foo/**', 'node_modules/bar/**' ],

			// for tree-shaking, properties will be declared as
			// variables, using either `var` or `const`
			preferConst: true, // Default: false

			// specify indentation for the generated default export —
			// defaults to '\t'
			indent: '  ',

			// ignores indent and generates the smallest code
			compact: true, // Default: false

			// generate a named export for every property of the JSON object
			namedExports: true // Default: true
		})
	],
};
