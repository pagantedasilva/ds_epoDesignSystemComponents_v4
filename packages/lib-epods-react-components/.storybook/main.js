const path = require('path');

// Export a function. Accept the base config as the only param.
module.exports = {
	stories: [
		'../src/Components/Avatar/**/*.stories.@(tsx|mdx)',
		'../src/Pages/**/*.stories.@(tsx|mdx)',
		'../src/Icons/**/*.stories.@(tsx|mdx)',
		'../src/Components/Accordion/**/*.stories.@(tsx|mdx)',
		'../src/Components/Badge/**/*.stories.@(tsx|mdx)',
		'../src/Components/Breadcrumbs/**/*.stories.@(tsx|mdx)',
		'../src/Components/Button/**/*.stories.@(tsx|mdx)',
		'../src/Components/Button-group/**/*.stories.@(tsx|mdx)',
		'../src/Components/Split-button/**/*.stories.@(tsx|mdx)',
		'../src/Components/Card/**/*.stories.@(tsx|mdx)',
		'../src/Components/Checkbox/**/*.stories.@(tsx|mdx)',
		//'../src/Components/Context-menu/**/*.stories.@(tsx|mdx)',
		'../src/Components/Contextmenu-next/**/*.stories.@(tsx|mdx)',
		'../src/Components/Data-table/**/*.stories.@(tsx|mdx)',
		'../src/Components/Datepicker/**/*.stories.@(tsx|mdx)',
		'../src/Components/Dialog/**/*.stories.@(tsx|mdx)',
		'../src/Components/Drawer/**/*.stories.@(tsx|mdx)',
		'../src/Components/Dropdown/**/*.stories.@(tsx|mdx)',
		'../src/Components/Feedback/**/*.stories.@(tsx|mdx)',
		'../src/Components/Form-control/**/*.stories.@(tsx|mdx)',
		'../src/Components/Icon/**/*.stories.@(tsx|mdx)',
		'../src/Components/Input/**/*.stories.@(tsx|mdx)',
		'../src/Components/Dossier-input/**/*.stories.@(tsx|mdx)',
		'../src/Components/Layer/**/*.stories.@(tsx|mdx)',
		'../src/Components/Link/**/*.stories.@(tsx|mdx)',
		'../src/Components/List/**/*.stories.@(tsx|mdx)',
		'../src/Components/Notification/**/*.stories.@(tsx|mdx)',
		'../src/Components/Paginator/**/*.stories.@(tsx|mdx)',
		'../src/Components/Panel/**/*.stories.@(tsx|mdx)',
		'../src/Components/Popover/**/*.stories.@(tsx|mdx)',
		'../src/Components/Progress-bar/**/*.stories.@(tsx|mdx)',
		'../src/Components/Radio/**/*.stories.@(tsx|mdx)',
		'../src/Components/Radio-group/**/*.stories.@(tsx|mdx)',
		'../src/Components/Sidebar/**/*.stories.@(tsx|mdx)',
		'../src/Components/SidebarLegacy/**/*.stories.@(tsx|mdx)',
		'../src/Components/Skeleton/**/*.stories.@(tsx|mdx)',
		'../src/Components/Slider/**/*.stories.@(tsx|mdx)',
		'../src/Components/Spinner/**/*.stories.@(tsx|mdx)',
		'../src/Components/Tabs/**/*.stories.@(tsx|mdx)',
		'../src/Components/Tag/**/*.stories.@(tsx|mdx)',
		'../src/Components/Textarea/**/*.stories.@(tsx|mdx)',
		'../src/Components/Time-picker/**/*.stories.@(tsx|mdx)',
		'../src/Components/Toggle/**/*.stories.@(tsx|mdx)',
		'../src/Components/Tooltip/**/*.stories.@(tsx|mdx)',
		'../src/Components/Treeview/**/*.stories.@(tsx|mdx)',
		'../src/Components/Typography/**/*.stories.@(tsx|mdx)',
		'../src/Components/Data-tree/**/*.stories.@(tsx|mdx)',
		'../src/Components/Upload/**/*.stories.@(tsx|mdx)',
		'../src/Components/Header/**/*.stories.@(tsx|mdx)',
		'../src/Components/Header-next/**/*.stories.@(tsx|mdx)',
		//'../src/Components/Templates/**/*.stories.@(tsx|mdx)',
		'../src/Components/Shell/**/*.stories.@(tsx|mdx)',
		'../src/Components/Dropdown-button/**/*.stories.@(tsx|mdx)',
		'../src/Lib/FocusManager/**/*.stories.@(tsx|mdx)',
		'../src/Lib/KeyboardShortcuts/**/*.stories.@(tsx|mdx)',
		'../src/Lib/SettingsMenu/**/*.stories.@(tsx|mdx)',
		'../src/Components/Application-number/**/*.stories.@(tsx|mdx)',
		'../src/Components/Filter/**/*.stories.@(tsx|mdx)',
		'../src/Components/Dropdown-button/**/*.stories.@(tsx|mdx)',
		'../src/Components/External-panel/**/*.stories.@(tsx|mdx)',
		'../src/Components/Paginator/**/*.stories.@(tsx|mdx)',
		'../src/Components/Stepper/**/*.stories.@(tsx|mdx)',
		'../src/Components/Flexlayout/**/*.stories.@(tsx|mdx)',
		'../src/Components/Calendar-base/**/*.stories.@(tsx|mdx)',
		'../src/Components/Toolbar/**/*.stories.@(tsx|mdx)',
		'../src/Components/Role-indicator/**/*.stories.@(tsx|mdx)',
		'../src/Components/Timeline/**/*.stories.@(tsx|mdx)',
		'../src/Components/Aside/**/*.stories.@(tsx|mdx)',
		'../src/Components/Priority-container/**/*.stories.@(tsx|mdx)',
		'../src/Components/Drag-and-drop-new/**/*.stories.@(tsx|mdx)',
	],
	addons: [
		'@storybook/addon-links',
		'@storybook/addon-viewport',
		'@storybook/addon-a11y',
		// '@storybook/addon-essentials', //tip from Florinel to deploy storybbok without issues with Timeline component
		'@whitespace/storybook-addon-html',
		'@storybook/addon-storysource',
		'storybook-dark-mode',
		'storybook-addon-themes',
		// '@storybook/addon-docs', //from Florinel to deploy storybbok without issues with Timeline component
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
