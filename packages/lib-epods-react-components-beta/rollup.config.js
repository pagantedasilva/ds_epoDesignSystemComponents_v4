import peerDepsExternal from 'rollup-plugin-peer-deps-external';
import commonjs from '@rollup/plugin-commonjs';
import postcss from 'rollup-plugin-postcss';
import typescript from 'rollup-plugin-typescript2';
import sass from 'rollup-plugin-sass';
import copy from 'rollup-plugin-copy';

const clear = require('rollup-plugin-clear');
const distFolder = 'build';

export default {
	input: [
		'src/Components/Button/index.tsx',
		'src/Components/Icon/index.tsx',
	],
	output: [
		{
			dir: distFolder,
			format: 'cjs',
			sourcemap: true,
		},
	],
	preserveModules: true, // Important if we want to code split
	plugins: [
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
		clear({
			targets: [distFolder], // required, point out which directories should be cleared.
			watch: true, // optional, whether clear the directores when rollup recompile on --watch mode. Default: false
		}),
	],
};
