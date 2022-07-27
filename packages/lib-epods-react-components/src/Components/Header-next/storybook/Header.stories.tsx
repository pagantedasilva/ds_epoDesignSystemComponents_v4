import React from 'react';
import { Header } from '..';
import { KeyboardShortcutsProvider } from '../../../Lib/KeyboardShortcuts';
import { shortcuts } from '../../../Lib/SettingsMenu/keyboardShortcuts';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';

export default {
	title: 'Navigation/HeaderNext',
	component: Header,
	argTypes: {
		epoLogo: { table: { category: 'Custom layout properties' }, control: { type: 'boolean' } },
		hamburgerMenu: { table: { category: 'Custom layout properties' }, control: { type: 'boolean' }, defaultValue: true },
		search: { table: { category: 'Custom layout properties' }, control: { type: 'boolean' } },
		searchButton: { table: { category: 'Custom layout properties' }, control: { type: 'boolean' } },
		connectivityStatus: { table: { category: 'Custom layout properties' }, control: { type: 'boolean' } },
		languageSelector: { table: { category: 'Custom layout properties' }, control: { type: 'boolean' } },
		voiceCommand: { table: { category: 'Custom layout properties' }, control: { type: 'boolean' } },
		themeSwitch: { table: { category: 'Custom layout properties' }, control: { type: 'boolean' }, defaultValue: true },
		secondWindow: { table: { category: 'Custom layout properties' }, control: { type: 'boolean' } },
		keyboardShortcut: { table: { category: 'Custom layout properties' }, control: { type: 'boolean' }, defaultValue: true },
		settings: { table: { category: 'Custom layout properties' }, control: { type: 'boolean' } },
		help: { table: { category: 'Custom layout properties' }, control: { type: 'boolean' } },
		globalNavigation: { table: { category: 'Custom layout properties' }, control: { type: 'boolean' } },
		onClickEpoLogo: { table: { disable: true } },
		onClickProductName: { table: { disable: true } },
		onHamburgerMenu: { table: { disable: true } },
		onSearchType: { table: { disable: true } },
		onClickSearchButton: { table: { disable: true } },
		onClickConnectivityStatus: { table: { disable: true } },
		onClickLanguageSelector: { table: { disable: true } },
		onClickVoiceCommand: { table: { disable: true } },
		onThemeSwitch: { table: { disable: true } },
		onClickSecondWindow: { table: { disable: true } },
		onClickKeyboardShortcut: { table: { disable: true } },
		onClickSettings: { table: { disable: true } },
		onClickHelp: { table: { disable: true } },
		onClickGlobalNavigation: { table: { disable: true } },
		onClickAvatar: { table: { disable: true } },
		backgroundColor: { table: { category: 'Theme and layout' }, control: { type: 'color' } },
		...getStorybookBaseTableConfig,
		// -----------------------------------
		id: { table: { disable: true } },
		key: { table: { disable: true } },
		ref: { table: { disable: true } },
		className: { table: { disable: true } },
		'root-ref': { table: { disable: true } },
		'root-role': { table: { disable: true } },
		'root-tabindex': { table: { disable: true } },
		'root-props': { table: { disable: true } },
		name: { table: { disable: true } },
		tabIndex: { table: { disable: true } },
		'input-props': { table: { disable: true } },
	},
	parameters: {
		actions: {},
		docs: {
			description: {
				component: 'Header appears on the top of the page before the main region.',
			},
		},
	},
	args: {
		epo: "noDecorator",
	},
};

// todo-a11y: wrapper DIV required? currently removed

const HeaderV2 = ({ ...args }) => {
	return (
		<Header
			backgroundColor="var(--epods--color-bg)"
			zIndex={101}
			neutralLogo={
				<a href="https://www.epo.org" title="Go to EPO Homepage" aria-label="Go to EPO Homepage">
					<img src="https://via.placeholder.com/125x60" alt="Logo placeholder" />
				</a>
			}
			productName="EPO Product name"
			onClickKeyboardShortcut={() => console.log('Shortcut clicked')}
			onHamburgerMenu={() => console.log('Menu clicked')}
			{...args}
		/>
	);
};

const HeaderV2all = ({ ...args }) => {
	return (
		<Header
			backgroundColor="var(--epods--color-bg)"
			zIndex={101}
			neutralLogo={
				<a href="https://www.epo.org" title="Go to EPO Homepage" aria-label="Go to EPO Homepage">
					<img src="https://via.placeholder.com/125x60" alt="Logo placeholder" />
				</a>
			}
			productName="EPO Product name"
			onClickKeyboardShortcut={() => console.log('Shortcut clicked')}
			onHamburgerMenu={() => console.log('Menu clicked')}
			search={true}
			searchButton={true}
			languageSelector={true}
			help={true}
			globalNavigation={true}
			{...args}
		/>
	);
};

/*
		epoLogo: { table: { category: 'Custom layout properties' }, control: { type: 'boolean' } },
		hamburgerMenu: { table: { category: 'Custom layout properties' }, control: { type: 'boolean' }, defaultValue: true },
		search: { table: { category: 'Custom layout properties' }, control: { type: 'boolean' } },
		searchButton: { table: { category: 'Custom layout properties' }, control: { type: 'boolean' } },
		connectivityStatus: { table: { category: 'Custom layout properties' }, control: { type: 'boolean' } },
		languageSelector: { table: { category: 'Custom layout properties' }, control: { type: 'boolean' } },
		voiceCommand: { table: { category: 'Custom layout properties' }, control: { type: 'boolean' } },
		themeSwitch: { table: { category: 'Custom layout properties' }, control: { type: 'boolean' }, defaultValue: true },
		secondWindow: { table: { category: 'Custom layout properties' }, control: { type: 'boolean' } },
		keyboardShortcut: { table: { category: 'Custom layout properties' }, control: { type: 'boolean' }, defaultValue: true },
		settings: { table: { category: 'Custom layout properties' }, control: { type: 'boolean' } },
		help: { table: { category: 'Custom layout properties' }, control: { type: 'boolean' } },
		globalNavigation: { table: { category: 'Custom layout properties' }, control: { type: 'boolean' } },
		onClickEpoLogo: { table: { disable: true } },
		onClickProductName: { table: { disable: true } },
		onHamburgerMenu: { table: { disable: true } },
		onSearchType: { table: { disable: true } },
		onClickSearchButton: { table: { disable: true } },
		onClickConnectivityStatus: { table: { disable: true } },
		onClickLanguageSelector: { table: { disable: true } },
		onClickVoiceCommand: { table: { disable: true } },
		onThemeSwitch: { table: { disable: true } },
		onClickSecondWindow: { table: { disable: true } },
		onClickKeyboardShortcut: { table: { disable: true } },
		onClickSettings: { table: { disable: true } },
		onClickHelp: { table: { disable: true } },
		onClickGlobalNavigation: { table: { disable: true } },
		onClickAvatar: { table: { disable: true } },
*/

// todo-a11y: required here or better wrap complete app?

export const HeaderV2KS = ({ ...args }) => {
	return (
		<KeyboardShortcutsProvider allShortcuts={shortcuts}>
			<HeaderV2 {...args} />
		</KeyboardShortcutsProvider>
	);
};

export const HeaderV2ALL = ({ ...args }) => {
	return (
		<KeyboardShortcutsProvider allShortcuts={shortcuts}>
			<HeaderV2all {...args} />
		</KeyboardShortcutsProvider>
	);
};