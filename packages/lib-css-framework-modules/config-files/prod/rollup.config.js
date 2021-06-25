import generatePackageJson from 'rollup-plugin-generate-package-json';
import clear from 'rollup-plugin-clear';
import del from 'rollup-plugin-delete';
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
				private: true,
				sass: `${sassFolder}${pkg.sass}`,
				style: `${pkg.style}`,
			},
		}),
		// scss(),
		postcss({
			load: 'config-files/prod/postcss.config.js',
			extract: `lib/index.min.css`,
			minimize: false,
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
