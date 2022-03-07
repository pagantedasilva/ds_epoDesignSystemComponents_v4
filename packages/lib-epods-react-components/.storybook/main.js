const path = require('path');

// Export a function. Accept the base config as the only param.
module.exports = {
	stories: [
		'../src/Components/Avatar/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		'../src/Pages/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		'../src/Icons/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		'../src/Components/Accordion/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		'../src/Components/Badge/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		'../src/Components/Breadcrumbs/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		'../src/Components/Button/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		'../src/Components/Button-group/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		'../src/Components/Split-button/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		'../src/Components/Card/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		'../src/Components/Checkbox/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		//'../src/Components/Context-menu/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		'../src/Components/Contextmenu-next/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		'../src/Components/Data-table/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		'../src/Components/Datepicker/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		'../src/Components/Dialog/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		'../src/Components/Drawer/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		'../src/Components/Dropdown/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		'../src/Components/Feedback/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		'../src/Components/Form-control/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		'../src/Components/Icon/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		'../src/Components/Input/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		'../src/Components/Dossier-input/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		'../src/Components/Link/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		'../src/Components/List/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		'../src/Components/Notification/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		'../src/Components/Paginator/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		'../src/Components/Panel/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		'../src/Components/Popover/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		'../src/Components/Progress-bar/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		'../src/Components/Radio/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		'../src/Components/Radio-group/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		'../src/Components/Sidebar/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		'../src/Components/SidebarLegacy/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		'../src/Components/Skeleton/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		'../src/Components/Slider/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		'../src/Components/Spinner/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		'../src/Components/Tabs/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		'../src/Components/Tag/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		'../src/Components/Textarea/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		'../src/Components/Toggle/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		'../src/Components/Tooltip/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		'../src/Components/Treeview/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		'../src/Components/Data-tree/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		'../src/Components/Upload/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		'../src/Components/Header/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		//'../src/Components/Templates/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		'../src/Components/Shell/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		'../src/Components/Dropdown-button/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		'../src/Lib/FocusManager/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		'../src/Lib/KeyboardShortcuts/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		'../src/Lib/SettingsMenu/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		'../src/Components/Application-number/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		'../src/Components/Filter/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		'../src/Components/Dropdown-button/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		'../src/Components/External-panel/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		'../src/Components/Paginator/**/*.@(pg|drupal).stories.@(tsx|mdx)',
		'../src/Components/Stepper/**/*.@(pg|drupal).stories.@(tsx|mdx)',
      	'../src/Components/Flexlayout/**/*.@(pg|drupal).stories.@(tsx|mdx)',
      	'../src/Components/Calendar-base/**/*.@(pg|drupal).stories.@(tsx|mdx)',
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
