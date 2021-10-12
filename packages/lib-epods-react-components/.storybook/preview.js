import { document } from 'global';
import React, { Fragment, useEffect } from 'react';
import { Global, ThemeProvider, themes, createReset, convert, styled, useTheme } from '@storybook/theming';
// import { withCssResources } from '@storybook/addon-cssresources';
//import { DocsPage } from '@storybook/addon-docs/blocks';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
import { BaseProvider } from '../src/Themes/';
import { Theme } from '../src/Themes/themeProvider/ThemeProvider';
import addHeadWarning from './head-warning';
import '@epo/css-framework-modules-testing/lib/reset.min.css';
import '@epo/css-framework-modules-testing/lib/root.min.css';
import '@epo/css-framework-modules-testing/lib/base.min.css';
import '@epo/css-framework-modules-testing/lib/fontfaces.min.css';
import '@epo/css-framework-modules-testing/lib/typography.min.css';
import '@epo/css-framework-modules-testing/lib/layout.min.css';
import '@epo/css-framework-modules-testing/lib/utilities.min.css';
if (process.env.NODE_ENV === 'development') {
	addHeadWarning('development', 'Under development');
}

const engine = new Styletron({ prefix: 'epo-gsb-' });

export const parameters = {
	exportedParameter: 'exportedParameter',
	a11y: {
		config: {},
		options: {
			checks: { 'color-contrast': { options: { noScroll: true } } },
			restoreScroll: true,
		},
	},
	options: {
		/* storySort: (a, b) =>
        a[1].kind === b[1].kind ? 0 : a[1].id.localeCompare(b[1].id, undefined, { numeric: true }), */
		storySort: {
			order: [
				'Intro',
				'Pages',
				['Home', 'Login', 'Admin'],
				'Components',
				'Basics',
				'Form',
				'Navigation',
				'Information',
				'Overlays',
				'ToMigrate',
				'Experimental',
			],
		},
	},
	docs: {
		theme: themes.light,
		// TODO it is giving error to RUI
		///page: () => <DocsPage subtitleSlot={({ kind }) => `Subtitle: ${kind}`} />,
	},
	backgrounds: {
		values: [
			{ name: 'white', value: '#fff' },
			{ name: 'lightgray', value: '#f9f9f9' },
			{ name: 'gray', value: '#f2f2f2' },
			{ name: 'dark', value: '#333' },
		],
	},
	/*
    layout: 'centered'
        centered: center the component horizontally and vertically in the Canvas
        fullscreen: allow the component to expand to the full width and height of the Canvas
        padded: Add extra padding around the component */
};

export const decorators = [
	Story => (
		<StyletronProvider value={engine}>
			<BaseProvider theme={Theme}>
				<Story />
			</BaseProvider>
		</StyletronProvider>
	),
];
