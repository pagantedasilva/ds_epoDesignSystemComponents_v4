import generatePackageJson from 'rollup-plugin-generate-package-json';
import clear from 'rollup-plugin-clear';
import copy from 'rollup-plugin-copy';
import del from 'rollup-plugin-delete';
// import scss from 'rollup-plugin-scss';
import postcss from 'rollup-plugin-postcss';
import scss from 'rollup-plugin-scss';

import pkg from '../../package.json';

const distFolder = 'lib/';
const sassFolder = 'sass/';

export default {
	input: 'src/index.js',
	external: Object.keys(pkg.peerDependencies || {}),
	plugins: [
		del({
			targets: [`${distFolder}${pkg.main}`],
			verbose: true,
			force: true,
			hook: 'writeBundle',
		}),
		generatePackageJson({
			baseContents: {
				name: pkg.name,
				version: pkg.version,
				description: pkg.description,
				license: pkg.license,
				// main: pkg.main,
				// module: pkg.module,
				// peerDependencies: pkg.peerDependencies,
				private: true,
				sass: `${sassFolder}${pkg.sass}`,
				style: `${pkg.style}`,
			},
			// outputFolder: 'dist'
		}),
		/* copy({
			targets: [{ src: 'src/', dest: 'lib/' }],
			hook: 'writeBundle',
		}), */
		scss(), // will output compiled styles to [bundle_file_name].css
		postcss({
			load: 'config-files/prod/postcss.config.js',
<<<<<<< HEAD:packages/lib-css-framework-modules/config-files/prod/rollup.config.js
			extract: `${distFolder}${pkg.style}`,
			minimize: false,
=======
			extract: `${pkg.style}`,
			minimize: true,
>>>>>>> a4cbc258a768ff9c8894ec1087de9ab693e06f15:packages/lib-css-framework-splited/config-files/prod/rollup.config.js
			// to: 'index.min.css',
			// modules: true, // Rollup already detects .module.scss ending files for sass modules
			use: ['sass'],
			plugins: [],
		}),
		clear({
			targets: [distFolder], // required, point out which directories should be cleared.
			watch: true, // optional, whether clear the directores when rollup recompile on --watch mode. Default: false
		}),
	],
	output: [
		{
			name: pkg.name,
			file: distFolder + pkg.main,
			format: 'umd',
		},
	],
};
