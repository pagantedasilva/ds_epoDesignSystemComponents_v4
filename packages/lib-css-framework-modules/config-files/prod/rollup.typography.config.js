import generatePackageJson from 'rollup-plugin-generate-package-json';
import copy from 'rollup-plugin-copy';
import postcss from 'rollup-plugin-postcss';
import pkg from '../../package.json';

const distFolder = 'lib/';
const sassFolder = 'sass/';

export default {
	input: 'src/typography/index.js',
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
			targets: [{ src: 'src/typography/', dest: 'lib/' }],
			hook: 'writeBundle',
		}),
		postcss({
			load: 'config-files/prod/postcss.config.js',
			extract: `lib/typography.min.css`,
			minimize: false,
			use: ['sass'],
			plugins: [],
		}),
	],
	output: [
		{
			name: pkg.name,
			file: distFolder + 'typography.js',
			format: 'umd',
		},
	],
};
