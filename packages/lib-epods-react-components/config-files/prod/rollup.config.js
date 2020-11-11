const clear = require('rollup-plugin-clear');
import { resolveTypescriptPaths } from 'rollup-plugin-typescript-paths';
const typescript = require('rollup-plugin-typescript2');
const postcss = require('rollup-plugin-postcss');
const postcssUrl = require('postcss-url');
const postcssImport = require('postcss-import');
const resolve = require('rollup-plugin-node-resolve');
const commonJs = require('rollup-plugin-commonjs');
const copy = require('rollup-plugin-copy');
const pkg = require('../../package.json');

const distFolder = 'lib';

export default {
	input: 'src/index.ts',
	external: Object.keys(pkg.peerDependencies || {}),
	// TODO: ERROR MISSING GLOBAL VARIABLES
	// - https://github.com/rollup/rollup-plugin-babel/issues/162
	plugins: [
		resolve({}),
		commonJs({
			namedExports: {
				// left-hand side can be an absolute path, a path
				// relative to the current directory, or the name
				// of a module in node_modules
				// 'react-is': ['isValidElementType'],
				'../../node_modules/primereact/column.js': ['Column'],
				'../../node_modules/primereact/columngroup.js': ['ColumnGroup'],
				'../../node_modules/primereact/row.js': ['Row'],
				'../../node_modules/primereact/treetable.js': ['TreeTable'],
				'../../node_modules/primereact/datatable.js': ['DataTable'],
				'../../node_modules/primereact/fileupload.js': ['FileUpload'],
				'../../node_modules/primereact/contextmenu.js': ['ContextMenu'],
				'../../node_modules/react-is/index.js': ['isValidElementType'],
				'../../node_modules/prop-types/index.js': [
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
		typescript({
			clean: true,
			objectHashIgnoreUnknownHack: true,
		}),
		copy({
			targets: [{ src: 'src/themes/epo/assets/', dest: distFolder }],
			hook: 'writeBundle',
		}),
		resolveTypescriptPaths(),
		postcss({
			extract: false,
			use: ['sass'],
			plugins: [postcssImport(), postcssUrl({})],
		}),
		clear({
			targets: [distFolder], // required, point out which directories should be cleared.
			watch: true, // optional, whether clear the directores when rollup recompile on --watch mode. Default: false
		}),
	],
	output: [
		// {
		// 	name: pkg.name,
		// 	file: pkg.main,
		// 	format: 'umd',
		// 	globals: {
		// 		react: 'React',
		// 		'react-dom': 'ReactDOM',
		// 		'prop-types': 'PropTypes',
		// 	},
		// },
		{
			file: pkg.module,
			format: 'es',
			globals: {
				react: 'React',
				'react-dom': 'ReactDOM',
				'prop-types': 'PropTypes',
				'styletron-react': 'styletronReact',
				'styletron-engine-atomic': 'styletronEngineAtomic',
			},
		},
	],
};
