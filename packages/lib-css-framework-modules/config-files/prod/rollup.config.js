import generatePackageJson from 'rollup-plugin-generate-package-json';
import clear from 'rollup-plugin-clear';
import copy from 'rollup-plugin-copy';
import del from 'rollup-plugin-delete';
// import scss from 'rollup-plugin-scss';
import postcss from 'rollup-plugin-postcss';

import pkg from '../../package.json';

const distFolder = 'lib/';
const sassFolder = 'sass/';

export default [
	{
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
			copy({
				targets: [{ src: 'src/sass/', dest: 'lib/' }],
				hook: 'writeBundle',
			}),
			// scss(), // will output compiled styles to [bundle_file_name].css
			postcss({
				load: 'config-files/prod/postcss.config.js',
				extract: `${distFolder}${pkg.style}`,
				minimize: true,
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
	},
	{
		input: 'src/components/index.js',
		external: Object.keys(pkg.peerDependencies || {}),
		plugins: [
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
			// scss(), // will output compiled styles to [bundle_file_name].css
			postcss({
				load: 'config-files/prod/postcss.config.js',
				extract: `${distFolder}components.min.css`,
				minimize: true,
				// to: 'index.min.css',
				// modules: true, // Rollup already detects .module.scss ending files for sass modules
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
	},
	{
		input: 'src/root/index.js',
		external: Object.keys(pkg.peerDependencies || {}),
		plugins: [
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
			// scss(), // will output compiled styles to [bundle_file_name].css
			postcss({
				load: 'config-files/prod/postcss.config.js',
				extract: `${distFolder}root.min.css`,
				minimize: true,
				// to: 'index.min.css',
				// modules: true, // Rollup already detects .module.scss ending files for sass modules
				use: ['sass'],
				plugins: [],
			}),
		],
		output: [
			{
				name: pkg.name,
				file: distFolder + 'root.js',
				format: 'umd',
			},
		],
	},
	{
		input: 'src/base/index.js',
		external: Object.keys(pkg.peerDependencies || {}),
		plugins: [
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
			// scss(), // will output compiled styles to [bundle_file_name].css
			postcss({
				load: 'config-files/prod/postcss.config.js',
				extract: `${distFolder}base.min.css`,
				minimize: true,
				// to: 'index.min.css',
				// modules: true, // Rollup already detects .module.scss ending files for sass modules
				use: ['sass'],
				plugins: [],
			}),
		],
		output: [
			{
				name: pkg.name,
				file: distFolder + 'base.js',
				format: 'umd',
			},
		],
	},
	{
		input: 'src/fontfaces/index.js',
		external: Object.keys(pkg.peerDependencies || {}),
		plugins: [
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
			// scss(), // will output compiled styles to [bundle_file_name].css
			postcss({
				load: 'config-files/prod/postcss.config.js',
				extract: `${distFolder}fontfaces.min.css`,
				minimize: true,
				// to: 'index.min.css',
				// modules: true, // Rollup already detects .module.scss ending files for sass modules
				use: ['sass'],
				plugins: [],
			}),
		],
		output: [
			{
				name: pkg.name,
				file: distFolder + 'fontfaces.js',
				format: 'umd',
			},
		],
	},
	{
		input: 'src/typography/index.js',
		external: Object.keys(pkg.peerDependencies || {}),
		plugins: [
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
			// scss(), // will output compiled styles to [bundle_file_name].css
			postcss({
				load: 'config-files/prod/postcss.config.js',
				extract: `${distFolder}typography.min.css`,
				minimize: true,
				// to: 'index.min.css',
				// modules: true, // Rollup already detects .module.scss ending files for sass modules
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
	},
	{
		input: 'src/layout/index.js',
		external: Object.keys(pkg.peerDependencies || {}),
		plugins: [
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
			// scss(), // will output compiled styles to [bundle_file_name].css
			postcss({
				load: 'config-files/prod/postcss.config.js',
				extract: `${distFolder}layout.min.css`,
				minimize: true,
				// to: 'index.min.css',
				// modules: true, // Rollup already detects .module.scss ending files for sass modules
				use: ['sass'],
				plugins: [],
			}),
		],
		output: [
			{
				name: pkg.name,
				file: distFolder + 'layout.js',
				format: 'umd',
			},
		],
	},
	{
		input: 'src/reset/index.js',
		external: Object.keys(pkg.peerDependencies || {}),
		plugins: [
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
			// scss(), // will output compiled styles to [bundle_file_name].css
			postcss({
				load: 'config-files/prod/postcss.config.js',
				extract: `${distFolder}reset.min.css`,
				minimize: true,
				// to: 'index.min.css',
				// modules: true, // Rollup already detects .module.scss ending files for sass modules
				use: ['sass'],
				plugins: [],
			}),
		],
		output: [
			{
				name: pkg.name,
				file: distFolder + 'reset.js',
				format: 'umd',
			},
		],
	},
	{
		input: 'src/utilities/index.js',
		external: Object.keys(pkg.peerDependencies || {}),
		plugins: [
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
			// scss(), // will output compiled styles to [bundle_file_name].css
			postcss({
				load: 'config-files/prod/postcss.config.js',
				extract: `${distFolder}utilities.min.css`,
				minimize: true,
				// to: 'index.min.css',
				// modules: true, // Rollup already detects .module.scss ending files for sass modules
				use: ['sass'],
				plugins: [],
			}),
		],
		output: [
			{
				name: pkg.name,
				file: distFolder + 'utilities.js',
				format: 'umd',
			},
		],
	},
];
