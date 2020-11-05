import clear from 'rollup-plugin-clear';
import { resolveTypescriptPaths } from 'rollup-plugin-typescript-paths';
import typescript from 'rollup-plugin-typescript2';
// import generatePackageJson from 'rollup-plugin-generate-package-json';
import postcss from 'rollup-plugin-postcss';
import postcssUrl from 'postcss-url';
import postcssImport from 'postcss-import';
import resolve from 'rollup-plugin-node-resolve';
import commonJs from 'rollup-plugin-commonjs';
import pkg from '../../package.json';

// import scss from 'rollup-plugin-scss';

const distFolder = 'lib/';

export default {
	input: 'src/index.ts',
	external: Object.keys(pkg.peerDependencies || {}),
	// TODO: ERROR MISSING GLOBAL VARIABLES
	// - https://github.com/rollup/rollup-plugin-babel/issues/162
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
			// preferBuiltins: true,
		}),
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
					// url: 'inline',
					// url: 'copy',
					// basePath: 'src/themes/epo/assets',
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
				'react': 'React',
				'react-dom': 'ReactDOM',
				'prop-types': 'PropTypes'
			},
		},
		{
			file: pkg.module,
			format: 'es',
			globals: {
				'react': 'React',
				'react-dom': 'ReactDOM',
				'prop-types': 'PropTypes',
				'styletron-react': 'styletronReact',
				'styletron-engine-atomic': 'styletronEngineAtomic'
			},
		},
	],
};
