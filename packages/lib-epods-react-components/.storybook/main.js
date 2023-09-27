const path = require('path');

// Export a function. Accept the base config as the only param.
module.exports = {
	// opt in webpack5 (https://gist.github.com/shilman/8856ea1786dcd247139b47b270912324?ref=storybook-blog#upgrade)
	core: {
		builder: 'webpack5',
	},
	stories: [
		'../../lib-epods-ckeditor-component/src/Components/Editor/storybook/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Accordion/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Application-number/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Aside/**/*.stories.@(tsx|mdx)',
		'../src/Components/Avatar/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Badge/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Breadcrumbs/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Button-group/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Button/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Calendar-base/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Card/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Checkbox/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Contextmenu-next/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Data-table/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Data-tree/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Datepicker/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Dialog/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Dossier-input/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Drag-and-drop/**/*.stories.@(tsx|mdx)',
		'../src/Components/Drawer/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Dropdown-button/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Dropdown-button/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Dropdown/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Examiner/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/External-panel/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Feedback/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Filter/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Flexlayout/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Form-control/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Header-next/**/*.stories.@(tsx|mdx)',
		'../src/Components/Header/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/History-v2/**/*.stories.@(tsx|mdx)',
		'../src/Components/History/**/*.stories.@(tsx|mdx)',
		'../src/Components/Icon/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Input/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Item/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Layer/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Link/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/List/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Notification/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Paginator/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Paginator/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Panel/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/PhoneInput/**/*.stories.@(tsx|mdx)',
		'../src/Components/Plugins/**/*.stories.@(tsx|mdx)',
		'../src/Components/Popover/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Priority-container/**/*.stories.@(tsx|mdx)',
		'../src/Components/Progress-bar/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Radio-group/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Radio/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Role-indicator/**/*.stories.@(tsx|mdx)',
		'../src/Components/Shell/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Sidebar/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/SidebarLegacy/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Skeleton/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Slider/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Spinner/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Split-button/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Stepper/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Tabs/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/SessionTabs/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Tag/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Textarea/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Time-picker/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Toaster/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Toggle/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Toolbar/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Tooltip/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Treeview/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Typography/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Upload/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Components/Editor/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Icons/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Lib/FocusManager/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Lib/KeyboardShortcuts/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Lib/SettingsMenu/**/*.@(docs).stories.@(tsx|mdx)',
		'../src/Pages/**/*.@(docs).stories.@(tsx|mdx)',
		//'../src/Components/Context-menu/**/*.@(docs).stories.@(tsx|mdx)',
		//'../src/Components/Templates/**/*.@(docs).stories.@(tsx|mdx)',
	],

	addons: [
		'@storybook/addon-links',
		'@storybook/addon-viewport',
		'@storybook/addon-a11y',
		'@storybook/addon-docs',
		'@storybook/addon-essentials',
		'@whitespace/storybook-addon-html',
		'@storybook/addon-storysource',
		'storybook-dark-mode',
		'storybook-addon-themes',
		'@storybook/addon-queryparams',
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

	webpackFinal: async (config, { configType }) => {
		// `configType` has a value of 'DEVELOPMENT' or 'PRODUCTION'
		// You can change the configuration based on that.
		// 'PRODUCTION' is used when building the static version of storybook.

		config.optimization = {
			minimize: false,
			minimizer: [],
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
};
