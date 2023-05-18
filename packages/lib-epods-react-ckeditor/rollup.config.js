import commonjs from '@rollup/plugin-commonjs';
import json from '@rollup/plugin-json';
import del from 'rollup-plugin-delete';
import peerDepsExternal from 'rollup-plugin-peer-deps-external';
import postcss from 'rollup-plugin-postcss';
import sass from 'rollup-plugin-sass';
import typescript from 'rollup-plugin-typescript2';
import copy from 'rollup-plugin-copy';

const external = require('@yelo/rollup-node-external');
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
		copy({
			targets: [{ src: 'public', dest: 'lib' }],
			verbose: true,
		}),
		/* clear({
			targets: ['lib'], // required, point out which directories should be cleared.
			watch: true, // optional, whether clear the directores when rollup recompile on --watch mode. Default: false
		}), */
		json(),
	],
};
