import { document } from 'global';
import React, { Fragment, useEffect } from 'react';
import { Global, ThemeProvider, themes, createReset, convert, styled, useTheme } from '@storybook/theming';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
import { useStyletron } from '../src/Themes';
import { BaseProvider } from '../src/Themes/';
import { Button } from '../src/Components/Button';
import { Theme } from '../src/Themes/themeProvider/ThemeProvider';
import addHeadWarning from './head-warning'; // BUILD

//* SERVE
import '../src/Themes/CssFramework/reset/sass/main.scss'; // reset + reboot (new one)
import '../src/Themes/CssFramework/sizing/sass/main.scss'; // root
import '../src/Themes/CssFramework/color-palette/sass/main.scss'; // root
import '../src/Themes/CssFramework/theme-light/sass/main.scss'; // base
import '../src/Themes/CssFramework/theme-dark/sass/main.scss'; // baseDark
import '../src/Themes/CssFramework/fontface-neutral/sass/main.scss';
import '../src/Themes/CssFramework/fontface-epoicons/sass/_epoiconsfull.scss';
import '../src/Themes/CssFramework/typography/sass/main.scss';
import '../src/Themes/CssFramework/iconography/sass/_epoiconsfull.scss';
import '../src/Themes/CssFramework/iconography/sass/_epoicons.scss';
import '../src/Themes/CssFramework/components/sass/components/common';
import '../src/Themes/CssFramework/components/sass/components/primereact';
import '../src/Themes/CssFramework/grid/sass/main.scss'; //layout
import '../src/Themes/CssFramework/utilities/sass/main.scss';
import '../src/Themes/CssFramework/utilities/sass/vendors/utilities_responsive.scss';
import '../src/Themes/CssFramework/utilities/sass/container.scss';
/*/ // BUILD
import './CSS/reset.min.css'; // root
import './CSS/sizing.min.css'; // root
import './CSS/color-palette.min.css'; // root
import './CSS/theme-light.min.css'; // root
import './CSS/theme-dark.min.css'; // root
import './CSS/fontface-neutral.min.css';
import './CSS/fontface-epoicons-full.min.css';	
import './CSS/typography.min.css';
import './CSS/iconography-full.min.css';
import './CSS/components.min.css';
import './CSS/grid.min.css';
import './CSS/utilities.min.css';
import './CSS/utilities-responsive.min.css';
import './CSS/container.min.css';
//*/
import { ThemeSwitcher } from './ThemeSwitcher';
import { overArgs } from 'lodash';

const pjson = require('../package.json');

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
				'CssFramework',
				'ComponentsLibrary',
				['GettingStarted'],
				['Instalation', 'SimpleReactApp', 'ShadowRoot', 'StylingWithStyletron'],
				'Pages',
				['CssFramework', 'Home', 'Login', 'Admin'],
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
		theme: themes.default,
		// TODO it is giving error to RUI
		///page: () => <DocsPage subtitleSlot={({ kind }) => `Subtitle: ${kind}`} />,
	},
	backgrounds: {
		default: 'white',
		values: [
			{ name: 'white', value: '#fff' },
			{ name: 'gray', value: '#f2f2f2' },
			{ name: 'dark', value: '#333', default: true },
		],
	},

	themes: {
		default: 'corporate',
		list: [
			{ name: 'corporate', class: '', color: '#ffffff' },
			{ name: 'dark', class: 'dark', color: '#2f3a40' },
		],
	},

	darkMode: {
		// Override the corporate dark theme
		dark: { ...themes.dark, appBg: '#2f3a40' },
		// Override the corporate light theme
		light: { ...themes.light, appBg: 'white' },
		current: 'light',
		darkClass: 'dark',
		lightClass: 'light',
		classTarget: 'body',
		stylePreview: true,
	},
	/*
    layout: 'centered'
        centered: center the component horizontally and vertically in the Canvas
        fullscreen: allow the component to expand to the full width and height of the Canvas
        padded: Add extra padding around the component */
};

export const decorators = [
	(Story, options) => {
		const [css, theme] = useStyletron();
		return (
			<StyletronProvider value={engine} style={{ height: '100%' }}>
				<BaseProvider theme={Theme} style={{ height: '100%' }}>
					{options.args.epo === 'noDecorator' ? (
						<div id="theme-switcher-control">
							<Story style={{ height: '100%' }} />
						</div>
					) : (
						<div
							// className="-vw-100 -ff-base"
							style={{ height: '100%', backgroundColor: 'var(--epods--color-bg-canvas)' }}
						>
							{/* <div
								id="epods-openinnew-indicator"
								style={{
									position: 'absolute',
									top: '126px',
									right: '13px',
									minHeight: '32px !important',
									maxHeight: '32px !important',
									minWidth: '42px !important',
									maxWidth: '42px !important',
									border: '1px solid #ccc',
								}}
							>
								<Button
									$as="a"
									iconBefore="open_in_new"
									aria-label="Open in new tab"
									title="Open in new tab"
									theme="tertiary-phantom"
									className={
										' ' +
										css({
											minHeight: '32px !important',
											maxHeight: '32px !important',
											minWidth: '42px !important',
											maxWidth: '42px !important',
										})
									}
									target="_blank"
									href="#"
								></Button>
							</div> */}
							<div
								id="epods-version-indicator"
								style={{
									position: 'absolute',
									top: '80px',
									right: '18px',
									top: '11px',
									right: '22px',
									fontSize: '14px',
									minHeight: '32px !important',
									maxHeight: '32px !important',
									minWidth: '42px !important',
									maxWidth: '52px !important',
								}}
							>
								{pjson.version}
							</div>
							<ThemeSwitcher type="global" style={{ height: '100%' }} story={Story}>
								<Story style={{ height: '100%' }} />
							</ThemeSwitcher>
						</div>
					)}
				</BaseProvider>
			</StyletronProvider>
		);
	},
];
