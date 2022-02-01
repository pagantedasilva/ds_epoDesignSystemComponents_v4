const path = require('path');

// Export a function. Accept the base config as the only param.
module.exports = {
	stories: [
		'../src/Components/Avatar/**/*@(drupal|pg).stories.@(tsx|mdx)',
		'../src/Pages/**/*@(drupal|pg).stories.@(tsx|mdx)',
		'../src/Icons/**/*@(drupal|pg).stories.@(tsx|mdx)',
		'../src/Components/Accordion/**/*@(drupal|pg).stories.@(tsx|mdx)',
		'../src/Components/Badge/**/*@(drupal|pg).stories.@(tsx|mdx)',
		'../src/Components/Breadcrumbs/**/*@(drupal|pg).stories.@(tsx|mdx)',
		'../src/Components/Button/**/*@(drupal|pg).stories.@(tsx|mdx)',
		'../src/Components/Button-group/**/*@(drupal|pg).stories.@(tsx|mdx)',
		'../src/Components/Split-button/**/*@(drupal|pg).stories.@(tsx|mdx)',
		'../src/Components/Card/**/*@(drupal|pg).stories.@(tsx|mdx)',
		'../src/Components/Checkbox/**/*@(drupal|pg).stories.@(tsx|mdx)',
		'../src/Components/Context-menu/**/*@(drupal|pg).stories.@(tsx|mdx)',
		'../src/Components/Data-table/**/*@(drupal|pg).stories.@(tsx|mdx)',
		'../src/Components/Datepicker/**/*@(drupal|pg).stories.@(tsx|mdx)',
		'../src/Components/Dialog/**/*@(drupal|pg).stories.@(tsx|mdx)',
		'../src/Components/Drawer/**/*@(drupal|pg).stories.@(tsx|mdx)',
		'../src/Components/Dropdown/**/*@(drupal|pg).stories.@(tsx|mdx)',
		'../src/Components/Feedback/**/*@(drupal|pg).stories.@(tsx|mdx)',
		'../src/Components/Form-control/**/*@(drupal|pg).stories.@(tsx|mdx)',
		'../src/Components/Icon/**/*@(drupal|pg).stories.@(tsx|mdx)',
		'../src/Components/Input/**/*@(drupal|pg).stories.@(tsx|mdx)',
		'../src/Components/Dossier-input/**/*@(drupal|pg).stories.@(tsx|mdx)',
		'../src/Components/Link/**/*@(drupal|pg).stories.@(tsx|mdx)',
		'../src/Components/List/**/*@(drupal|pg).stories.@(tsx|mdx)',
		'../src/Components/Notification/**/*@(drupal|pg).stories.@(tsx|mdx)',
		'../src/Components/Paginator/**/*@(drupal|pg).stories.@(tsx|mdx)',
		'../src/Components/Panel/**/*@(drupal|pg).stories.@(tsx|mdx)',
		'../src/Components/Popover/**/*@(drupal|pg).stories.@(tsx|mdx)',
		'../src/Components/Progress-bar/**/*@(drupal|pg).stories.@(tsx|mdx)',
		'../src/Components/Radio/**/*@(drupal|pg).stories.@(tsx|mdx)',
		'../src/Components/Radio-group/**/*@(drupal|pg).stories.@(tsx|mdx)',
		'../src/Components/Sidebar/**/*@(drupal|pg).stories.@(tsx|mdx)',
		'../src/Components/SidebarLegacy/**/*@(drupal|pg).stories.@(tsx|mdx)',
		'../src/Components/Skeleton/**/*@(drupal|pg).stories.@(tsx|mdx)',
		'../src/Components/Slider/**/*@(drupal|pg).stories.@(tsx|mdx)',
		'../src/Components/Spinner/**/*@(drupal|pg).stories.@(tsx|mdx)',
		'../src/Components/Tabs-motion/**/*@(drupal|pg).stories.@(tsx|mdx)',
		'../src/Components/Tag/**/*@(drupal|pg).stories.@(tsx|mdx)',
		'../src/Components/Textarea/**/*@(drupal|pg).stories.@(tsx|mdx)',
		'../src/Components/Toggle/**/*@(drupal|pg).stories.@(tsx|mdx)',
		'../src/Components/Tooltip/**/*@(drupal|pg).stories.@(tsx|mdx)',
		'../src/Components/Treeview/**/*@(drupal|pg).stories.@(tsx|mdx)',
		'../src/Components/Data-tree/**/*@(drupal|pg).stories.@(tsx|mdx)',
		'../src/Components/Upload/**/*@(drupal|pg).stories.@(tsx|mdx)',
		'../src/Components/Header/**/*@(drupal|pg).stories.@(tsx|mdx)',
		//'../src/Components/Templates/**/*@(drupal|pg).stories.@(tsx|mdx)',
		'../src/Components/Shell/**/*@(drupal|pg).stories.@(tsx|mdx)',
		'../src/Components/Dropdown-button/**/*@(drupal|pg).stories.@(tsx|mdx)',
		'../src/Lib/FocusManager/**/*@(drupal|pg).stories.@(tsx|mdx)',
		'../src/Lib/KeyboardShortcuts/**/*@(drupal|pg).stories.@(tsx|mdx)',
		'../src/Components/Application-number/**/*@(drupal|pg).stories.@(tsx|mdx)',
		'../src/Components/Filter/**/*@(drupal|pg).stories.@(tsx|mdx)',
		'../src/Components/Dropdown-button/**/*@(drupal|pg).stories.@(tsx|mdx)',
		'../src/Components/External-panel/**/*@(drupal|pg).stories.@(tsx|mdx)',
		'../src/Components/Paginator/**/*@(drupal|pg).stories.@(tsx|mdx)',
		'../src/Components/Stepper/**/*@(drupal|pg).stories.@(tsx|mdx)',
      	'../src/Components/Flexlayout/**/*@(drupal|pg).stories.@(tsx|mdx)',
	],
	addons: [
		'@storybook/addon-links',
		'@storybook/addon-viewport',
		'@storybook/addon-a11y',
		'@storybook/addon-essentials',
		'@whitespace/storybook-addon-html',
		'@storybook/addon-storysource',
		'storybook-dark-mode',
		'storybook-addon-themes',
		'@storybook/addon-docs',
	],
	webpackFinal: async (config, { configType }) => {
		// `configType` has a value of 'DEVELOPMENT' or 'PRODUCTION'
		// You can change the configuration based on that.
		// 'PRODUCTION' is used when building the static version of storybook.

		// Make whatever fine-grained changes you need
		config.module.rules.push({
			test: /\.scss$/,
			use: ['style-loader', 'css-loader', 'sass-loader'],
			include: path.resolve(__dirname, '../'),
		});

		// Return the altered config
		return config;
	},
};
