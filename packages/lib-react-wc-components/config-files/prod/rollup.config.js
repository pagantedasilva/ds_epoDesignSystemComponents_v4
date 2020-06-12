import clear from 'rollup-plugin-clear';
import { resolveTypescriptPaths } from 'rollup-plugin-typescript-paths';
import typescript from 'rollup-plugin-typescript2';
// import generatePackageJson from 'rollup-plugin-generate-package-json';
import postcss from 'rollup-plugin-postcss';
import postcssUrl from 'postcss-url';
import postcssImport from 'postcss-import';
import resolve from 'rollup-plugin-node-resolve';
import commonJs from 'rollup-plugin-commonjs';
import json from '@rollup/plugin-json';
import builtins from 'rollup-plugin-node-builtins';
import globals from 'rollup-plugin-node-globals';

import pkg from '../../package.json';

const distFolder = 'lib/';

export default {
	input: 'src/index.ts',
	external: Object.keys(pkg.peerDependencies || {}),
	plugins: [
		// generatePackageJson({
		// 	baseContents: {
		// 		name: pkg.name,
		// 		version: pkg.version,
		// 		description: pkg.description,
		// 		private: pkg.private,
		// 		main: pkg.main,
		// 		module: pkg.module,
		// 		typings: 'src/index.d.ts',
		// 		peerDependencies: pkg.peerDependencies,
		// 	},
		// 	outputFolder: distFolder,
		// }),
		resolve({
			preferBuiltins: true,
			//module: true, //test
			//jsnext: true, //test
			//main: true, //test
			browser: true, //test,
			//extensions: ['.js'], //test,
		}),
		commonJs({
			namedExports: {
				// left-hand side can be an absolute path, a path
				// relative to the current directory, or the name
				// of a module in node_modules
				'css-in-js-utils': ['isPrefixedValue'],
				'prop-types': [
					'array',
					'bool',
					'func',
					'number',
					'object',
					'string',
					'symbol',
					'any',
					'arrayOf',
					'element',
					'elementType',
					'instanceOf',
					'node',
					'objectOf',
					'oneOf',
					'oneOfType',
					'shape',
					'exact',
				],
			},
		}),
		globals(),
		builtins(),
		json(),
		typescript({
			// useTsconfigDeclarationDir: true,
			clean: true,
			objectHashIgnoreUnknownHack: true,
		}),
		resolveTypescriptPaths(),
		postcss({
			extract: false,
			// modules: true, // Rollup already detects .module.scss ending files for sass modules
			use: ['sass'],
			plugins: [
				// smartAsset({
				// 	url: 'copy',
				// 	// base path to search assets from
				// 	basePath: path.resolve('assets/'),
				// 	// dir to copy assets
				// 	assetsPath: 'img',
				// 	// using hash names for assets (generates from asset content)
				// 	useHash: true
				// })
				postcssImport(),
				postcssUrl({
					url: 'inline',
					// url: 'copy',
					basePath: 'assets',
					// assetsPath: '/assets',
					// useHash: true,
					// append: true,
				}),
			],
		}),
		clear({
			targets: [distFolder], // required, point out which directories should be cleared.
			watch: true, // optional, whether clear the directores when rollup recompile on --watch mode. Default: false
		}),
		// scss(),
	],
	output: [
		{
			name: pkg.name,
			file: pkg.main,
			format: 'umd',
			globals: {
				react: 'React',
				'react-dom': 'ReactDOM',
			},
		},
		{
			file: pkg.module,
			format: 'es',
		},
	],
};
