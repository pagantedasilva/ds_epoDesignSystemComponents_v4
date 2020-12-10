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
		'src/Accordion/index.tsx',
		'src/Badge/index.tsx',
		'src/Breadcrumbs/index.tsx',
		'src/Button/index.tsx',
		'src/Button-group/index.tsx',
		'src/Card/index.tsx',
		'src/Checkbox/index.tsx',
		'src/Context-menu/index.tsx',
		// 'src/Css-framework-base/index.js',
		'src/Data-tree/index.tsx',
		'src/Datatable/index.tsx',
		'src/Datepicker/index.tsx',
		'src/Dialog/index.tsx',
		'src/Dossier-input/index.tsx',
		'src/Drawer/index.tsx',
		'src/Dropdown/index.tsx',
		'src/Dropdown-panel/index.tsx',
		'src/Feedback/index.tsx',
		'src/Form-control/index.tsx',
		'src/Header/index.tsx',
		'src/Hoc/index.tsx',
		'src/Icon/index.tsx',
		'src/Input/index.tsx',
		'src/Link/index.tsx',
		'src/Notification/index.tsx',
		'src/Numbered-steps/index.tsx',
		'src/Panel/index.tsx',
		'src/Popover/index.tsx',
		'src/Progress-bar/index.tsx',
		'src/Progress-steps/index.tsx',
		'src/Radio/index.tsx',
		'src/Shell/index.tsx',
		'src/Side-bar/index.tsx',
		'src/Skeleton/index.tsx',
		'src/Slider/index.tsx',
		'src/Spinner/index.tsx',
		'src/Tab-motion/index.tsx',
		'src/Tabs-motion/index.tsx',
		'src/Tag/index.tsx',
		'src/Textarea/index.tsx',
		'src/Toggle/index.tsx',
		'src/Toolbar/index.tsx',
		'src/Tooltip/index.tsx',
		'src/Tree-view/index.tsx',
		'src/Upload_v2/index.tsx',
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
