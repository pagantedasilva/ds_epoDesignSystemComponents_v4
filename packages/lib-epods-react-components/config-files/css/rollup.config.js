import generatePackageJson from 'rollup-plugin-generate-package-json';
import del from 'rollup-plugin-delete';
import postcss from 'rollup-plugin-postcss';
import pkg from '../../package.json';

const distFolder = 'lib/';
const sassFolder = 'sass/';

export default {
	input: 'src/Themes/CssFramework/index.js',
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
		postcss({
			load: 'config-files/css/postcss.config.js',
			extract: `lib/CSS/index.min.css`,
			minimize: false,
			use: ['sass'],
			plugins: [],
		}),
	],
	output: [
		{
			name: pkg.name,
			file: distFolder + 'CSS/' + pkg.main,
			format: 'umd',
		},
	],
};
