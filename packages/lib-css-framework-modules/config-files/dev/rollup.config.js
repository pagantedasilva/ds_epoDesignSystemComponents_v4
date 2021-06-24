import generatePackageJson from 'rollup-plugin-generate-package-json';
import clear from 'rollup-plugin-clear';
import copy from 'rollup-plugin-copy';
import del from 'rollup-plugin-delete';
// import scss from 'rollup-plugin-scss';
import postcss from 'rollup-plugin-postcss';

import pkg from '../../package.json';

const distFolder = 'lib/';
const sassFolder = 'sass/';
const styleEntryFile = 'index.css';

export default {
	//input: 'src/index.js',
	input: ['src/components/index.js', 'src/global/index.js', 'src/utilities/index.js', 'src/typography/index.js'],
	preserveModules: true,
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
				style: styleEntryFile,
			},
			// outputFolder: 'dist'
		}),
		copy({
			targets: [{ src: 'src/sass/', dest: 'lib/' }],
			hook: 'writeBundle',
		}),
		// scss(), // will output compiled styles to [bundle_file_name].css
		postcss({
			load: 'config-files/dev/postcss.config.js',
			extract: `${distFolder}${styleEntryFile}`,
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
			//file: distFolder + pkg.main,
			dir: distFolder,
			///format: 'umd',
			format: 'esm',
		},
	],
};
