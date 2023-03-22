import commonjs from '@rollup/plugin-commonjs';
import external from 'rollup-plugin-peer-deps-external';
import json from '@rollup/plugin-json';
import peerDepsExternal from 'rollup-plugin-peer-deps-external';
import postcss from 'rollup-plugin-postcss';
import del from 'rollup-plugin-delete';
import typescript from 'rollup-plugin-typescript2';

const clear = require('rollup-plugin-clear');

export default {
	input: ['src/Components/Editor/index.tsx'],
	output: [
		{
			//file: packageJson.main,
			dir: 'lib',
			format: 'cjs',
			sourcemap: true,
			name: 'react-lib',
		},
	],
	external: external(),
	preserveModules: true,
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
		/* clear({
			targets: ['lib'], // required, point out which directories should be cleared.
			watch: true, // optional, whether clear the directores when rollup recompile on --watch mode. Default: false
		}), */
		json(),
	],
};
