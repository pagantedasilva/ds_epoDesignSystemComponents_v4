const path = require('path');

// Export a function. Accept the base config as the only param.
module.exports = {
	// opt in webpack5 (https://gist.github.com/shilman/8856ea1786dcd247139b47b270912324?ref=storybook-blog#upgrade)
	core: {
		builder: 'webpack5',
	},
	stories: [
		'../../lib-epods-ckeditor-component/src/Components/Editor/storybook/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Accordion/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Application-number/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Aside/**/*.stories.@(tsx|mdx)',
		'../src/Components/Avatar/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Badge/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Breadcrumbs/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Button-group/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Button/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Calendar-base/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Card/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Checkbox/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Contextmenu/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Data-table/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Data-tree/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Datepicker/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Dialog/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Dossier-input/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Drag-and-drop/**/*.stories.@(tsx|mdx)',
		'../src/Components/Drawer/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Dropdown-button/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Dropdown-button/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Dropdown-button-floating-PoC/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Dropdown/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Examiner/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/External-panel/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Feedback/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Filter/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Flexlayout/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Form-control/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Header-neutral/**/*.stories.@(tsx|mdx)',
		'../src/Components/Header-next/**/*.stories.@(tsx|mdx)',
		'../src/Components/Header/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/History-v2/**/*.stories.@(tsx|mdx)',
		'../src/Components/History-v3/**/*.stories.@(tsx|mdx)',
		'../src/Components/History/**/*.stories.@(tsx|mdx)',
		'../src/Components/Icon/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Input/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Item/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Layer/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Link/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/List/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Notification/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Paginator/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Paginator/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Panel/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/PhoneInput/**/*.stories.@(tsx|mdx)',
		'../src/Components/Plugins/**/*.stories.@(tsx|mdx)',
		'../src/Components/Popover/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Priority-container/**/*.stories.@(tsx|mdx)',
		'../src/Components/Progress-bar/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Radio-group/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Radio/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Role-indicator/**/*.stories.@(tsx|mdx)',
		'../src/Components/Shell/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Sidebar/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/SideCanvas/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/SidebarLegacy/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Skeleton/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Slider/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Spinner/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Split-button/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Stepper/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Steps/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Tabs/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/SessionTabs/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/PanelResizer__PoC/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Tag/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Textarea/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Time-picker/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Toaster/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Toggle/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Toolbar/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Tooltip/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Treeview/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Typography/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Upload/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Editor/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Icons/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Lib/FocusManager/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Lib/KeyboardShortcuts/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Lib/SettingsMenu/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Lib/HighlighterFilter/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Lib/SimpleFocusManager/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Pages/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		//'../src/Components/Context-menu/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		//'../src/Components/Templates/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Application-number/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Filter/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Dropdown-button/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/External-panel/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Paginator/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Stepper/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Flexlayout/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Calendar-base/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Toolbar/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Toaster/**/*.@(pg|docs|drupal).stories.@(tsx|mdx)',
		'../src/Components/Role-indicator/**/*.stories.@(tsx|mdx)',
		'../src/Components/History/**/*.stories.@(tsx|mdx)',
		'../src/Components/History-v2/**/*.stories.@(tsx|mdx)',
		'../src/Components/History-v3/**/*.stories.@(tsx|mdx)',
		'../src/Components/Aside/**/*.stories.@(tsx|mdx)',
		'../src/Components/Priority-container/**/*.stories.@(tsx|mdx)',
		'../src/Components/Drag-and-drop/**/*.stories.@(tsx|mdx)',
		'../src/Components/Drag-and-drop-v2/**/*.stories.@(tsx|mdx)',
		'../src/Components/Drag-and-drop-v3/**/*.stories.@(tsx|mdx)',
		'../src/Components/PhoneInput/**/*.stories.@(tsx|mdx)',
		'../src/Components/Implode/**/*.stories.@(tsx|mdx)',
		'../src/Components/ItemList/**/*.stories.@(tsx|mdx)',
		'../src/Components/Settings-panel/**/*.stories.@(tsx|mdx)',
		'../src/Components/File-number-input/**/*.stories.@(tsx|mdx)',
		'../src/Components/DrupalWrapper/**/*.stories.@(tsx|mdx)',
		'../src/Components/AppSwitcher/**/*.stories.@(tsx|mdx)',
	],

	addons: [
		'@storybook/addon-links',
		'@storybook/addon-viewport',
		'@storybook/addon-a11y',
		'@storybook/addon-docs',
		'@storybook/addon-essentials',
		// '@whitespace/storybook-addon-html',
		'@storybook/addon-storysource',
		'storybook-dark-mode',
		'storybook-addon-themes',
		// '@storybook/addon-queryparams',
		'storybook-addon-designs',
		{
			name: '@storybook/addon-postcss',
			options: {
				postcssLoaderOptions: {
					implementation: require('postcss'),
				},
			},
		},
	],

	webpackFinal: async (config) => {
		// `configType` has a value of 'DEVELOPMENT' or 'PRODUCTION'
		// You can change the configuration based on that.
		// 'PRODUCTION' is used when building the static version of storybook.

		config.optimization = {
			minimize: false,
			minimizer: [],
			moduleIds: 'named',
		};
		// Make whatever fine-grained changes you need
		config.module.rules.push({
			test: /\.scss$/,
			use: ['style-loader', 'css-loader', 'sass-loader'],
			include: path.resolve(__dirname, '../'),
		});

		// Return the altered config
		return config;
	},
	core: {
		builder: 'webpack5',
	},

	/**
	 * Prevents error see:
	 * https://github.com/storybookjs/storybook/issues/21642
	 * https://github.com/hipstersmoothie/react-docgen-typescript-plugin/issues/78
	 */
	typescript: {
		reactDocgen: 'none',
	},
};
