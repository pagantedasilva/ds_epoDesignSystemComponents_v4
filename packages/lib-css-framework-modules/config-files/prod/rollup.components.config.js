import generatePackageJson from 'rollup-plugin-generate-package-json';
import copy from 'rollup-plugin-copy';
import postcss from 'rollup-plugin-postcss';
import pkg from '../../package.json';

const distFolder = 'lib/';
const sassFolder = 'sass/';

export default {
	input: 'src/components/index.js',
	external: Object.keys(pkg.peerDependencies || {}),
	plugins: [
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
		copy({
			targets: [{ src: 'src/components/', dest: 'lib/' }],
			hook: 'writeBundle',
		}),
		postcss({
			load: 'config-files/prod/postcss.config.js',
			extract: `lib/components.min.css`,
			minimize: false,
			use: ['sass'],
			plugins: [],
		}),
	],
	output: [
		{
			name: pkg.name,
			file: distFolder + 'components.js',
			format: 'umd',
		},
	],
};
