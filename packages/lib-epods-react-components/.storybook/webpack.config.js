/* eslint-disable @typescript-eslint/no-var-requires */
const path = require('path');
const { TsConfigPathsPlugin } = require('awesome-typescript-loader');
// const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const devMode = process.env.NODE_ENV !== 'production';

const createCompiler = require('@storybook/addon-docs/mdx-compiler-plugin');

// READ for Sass/Css modules: https://codeburst.io/4-four-ways-to-style-react-components-ac6f323da822
// Alternative: CRA already has scss modules configured. Take the idea from it.

module.exports = ({ config, mode }) => {
	config.devServer = {
		inline: true,
		hot: true,
	};

	// config.plugins.push(new MiniCssExtractPlugin({
	//   // Options similar to the same options in webpackOptions.output
	//   // both options are optional
	//   filename: devMode ? '[name].css' : '[name].[hash].css',
	//   chunkFilename: devMode ? '[id].css' : '[id].[hash].css',
	// }));

	config.module.rules.push({
		test: /\.(ts|tsx)$/,
		use: [
			// {
			//   loader: require.resolve("babel-loader"),
			//   options: {
			//     presets: [['react-app', { flow: false, typescript: true }]],
			//   }
			// },
			{
				loader: require.resolve('awesome-typescript-loader'),
			},
			/* {
				loader: '@mdx-js/loader',
				options: {
					compilers: [createCompiler({})],
				},
			}, */
			// require.resolve("react-docgen-typescript-loader")
			/* {
				loader: require.resolve('react-docgen-typescript-loader'),
			}, */	
		],
	});

	/* config.module.rules.push({
		test: /\.(stories|story)\.mdx$/,
		use: [
			{
				loader: 'babel-loader',
				// may or may not need this line depending on your app's setup
				plugins: ['@babel/plugin-transform-react-jsx'],
			},
			{
				loader: '@mdx-js/loader',
				options: {
					compilers: [createCompiler({})],
				},
			},
		],
	}); */

	/* 	config.module.rules.push({
		test: /\.(stories|story)\.[tj]sx?$/,
		loader: require.resolve('@storybook/source-loader'),
		exclude: [/node_modules/],
		enforce: 'pre',
	});

	config.module.rules.push({
		test: /\.module\.s(a|c)ss$/,
		use: [
			{ loader: 'style-loader', options: { sourceMap: devMode } }, // MiniCssExtractPlugin.loader does not refresh style changes
			{
				loader: 'css-loader',
				options: {
					// modules: true,
					modules: {
						mode: 'local',
						localIdentName: '[name]__[local]___[hash:base64:5]',
						// context: path.resolve(__dirname, 'src'),
						// hashPrefix: 'flcc-ui-lib',
					},
					// localIdentName: '[name]__[local]___[hash:base64:5]',
					localsConvention: 'camelCase',
					// camelCase: true,
					sourceMap: devMode,
				},
			},
			'resolve-url-loader',
			{ loader: 'sass-loader', options: { sourceMap: devMode } },
		],
		include: path.resolve(__dirname, '../src/'),
		exclude: path.resolve(__dirname, '../node_modules/'),
	}); */

	config.module.rules.push({
		test: /\.s(a|c)ss$/,
		exclude: /\.module.(s(a|c)ss)$/,
		use: [
			{ loader: 'style-loader' }, // MiniCssExtractPlugin.loader does not refresh style changes
			{ loader: 'css-loader', options: {} },
			'resolve-url-loader',
			{ loader: 'sass-loader', options: { sourceMap: devMode } },
		],
		include: path.resolve(__dirname, '../'),
	});

	// config.module.rules.push({
	//   test: /\.js$/,
	//   exclude: /node_modules\/(?!(dom7|swiper)\/).*/,
	//   loader: require.resolve("babel-loader"),
	// });

	config.resolve.extensions.push('.ts', '.tsx');
	config.resolve.plugins = config.resolve.plugins || [];
	config.resolve.plugins.push(new TsConfigPathsPlugin()); // To resolve baseURL and paths in tsconfig.json correctly

	return config;
};
