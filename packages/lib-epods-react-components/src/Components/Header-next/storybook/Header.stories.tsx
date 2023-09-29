import React, { ReactNode } from 'react';
import axios from 'axios';
import MockAdapter from 'axios-mock-adapter';
import { Header } from '..';
import { Dropdown } from '../../Dropdown';
import { FormControl } from '../../Form-control';
import { useStyletron } from '../../../Themes';
import { KeyboardShortcutsProvider } from '../../../Lib/KeyboardShortcuts';
import { headerShortcuts } from '../shortcuts/headerShortcuts';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { userData } from './mockData';
import { UserData } from '../types';

import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { argTypes } from './config/argTypes';

export default {
	title: 'EPO/HeaderNext',
	component: Header,
	argTypes: {
		epoLogo: { table: { category: 'Custom layout properties' }, control: { type: 'boolean' } },
		hamburgerMenu: {
			table: { category: 'Custom layout properties', disable: true },
			control: { type: 'boolean' },
			defaultValue: true,
		},
		search: { table: { category: 'Custom layout properties', disable: true }, control: { type: 'boolean' } },
		searchButton: { table: { category: 'Custom layout properties', disable: true }, control: { type: 'boolean' } },
		connectivityStatus: {
			table: { category: 'Custom layout properties', disable: true },
			control: { type: 'boolean' },
		},
		languageSelector: {
			table: { category: 'Custom layout properties', disable: true },
			control: { type: 'boolean' },
		},
		voiceCommand: { table: { category: 'Custom layout properties', disable: true }, control: { type: 'boolean' } },
		themeSwitch: {
			table: { category: 'Custom layout properties', disable: true },
			control: { type: 'boolean' },
			defaultValue: true,
		},
		secondWindow: { table: { category: 'Custom layout properties', disable: true }, control: { type: 'boolean' } },
		keyboardShortcut: {
			table: { category: 'Custom layout properties' },
			control: { type: 'boolean' },
			defaultValue: true,
		},
		settings: { table: { category: 'Custom layout properties', disable: true }, control: { type: 'boolean' } },
		help: { table: { category: 'Custom layout properties', disable: true }, control: { type: 'boolean' } },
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
	args: {
		story: 'prod',
	},
	parameters: {
		...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
	},
};

// todo-a11y: wrapper DIV required? currently removed

const HeaderV2 = ({ ...args }) => {
	return (
		<div style={{ margin: 0 }}>
			<Header
				{...args}
				backgroundColor="var(--epods--color-bg)"
				zIndex={101}
				productName="EPO Product name"
				onClickKeyboardShortcut={() => console.log('Shortcut clicked')}
				// onHamburgerMenu={() => console.log('Menu clicked')}
				epoLogo
				epoLogoSrcPath="https://www.epo.org/themes/custom/epo_org/logo.svg"
				epoLogoTargetUrl="https://www.epo.org"
				themeSwitch={false}
			/>
		</div>
	);
};

const HeaderV2all = ({ ...args }) => {
	return (
		<Header
			{...args}
			backgroundColor="var(--epods--color-bg)"
			zIndex={101}
			epoLogo
			epoLogoSrcPath="https://www.epo.org/themes/custom/epo_org/logo.svg"
			epoLogoTargetUrl="https://www.epo.org"
			productName="EPO Project"
			onClickKeyboardShortcut={() => console.log('Shortcut clicked')}
			// onHamburgerMenu={() => console.log('Menu clicked')}
			// search
			// searchButton={false}
			// languageSelector={true}
			// onClickLanguageSelector={lng => console.log('Language selected: ', lng)}
			// help
			globalNavigation
			keyboardShortcut
			themeSwitch={false}
		/>
	);
};

export const PlaygroundLite = ({ ...args }) => {
	const options = [
		{ label: 'Pedro Agante Da Silva', id: '1' },
		{ label: 'Manuel Calvo Catalan', id: '2' },
		{ label: 'Florinel Maierean', id: '3' },
		{ label: 'Ionut Pistol', id: '4' },
		{ label: 'Enric Ruhi Velasco', id: '5' },
		{ label: 'Martin Augustinovic', id: '6' },
		{ label: 'Sara Martins', id: '7' },
	];
	const [loggedUserId, setLoggedUserId] = React.useState('1');
	const [loggedInUser, setLoggedInUser] = React.useState<UserData>({
		userId: '0',
		userName: '',
		allProjects: [],
		highlightedProjects: [],
	});
	const [dropdownValue, setDropdownValue] = React.useState([options[0]]);

	const mock = new MockAdapter(axios);
	mock.onGet('/user', { params: { loggedUserId } }).reply(
		200,
		userData.find(user => user.userId.toString() === loggedUserId),
	);

	const setUser = data => {
		setDropdownValue(data);
		setLoggedUserId(data[0].id);
	};

	React.useEffect(() => {
		const fetchUsers = async () => {
			try {
				const result = await axios.get('/user', { params: { loggedUserId } });
				setLoggedInUser(result.data);
			} catch (e) {
				return [];
			}
		};

		fetchUsers();
	}, [loggedUserId]);
	return (
		<KeyboardShortcutsProvider allShortcuts={headerShortcuts}>
			<HeaderV2all
				loggedInUser={loggedInUser}
				onUserStateChange={newUserData => {
					console.log('-----------New user data-----------');
					console.log(newUserData);
					console.log('-----------------------------------');
				}}
				{...args}
			/>
			<div className="p-m" style={{ width: '300px' }}>
				<FormControl
					label={
						<>
							Select a <span className="regular">user</span>
						</>
					}
				>
					<Dropdown
						id="epo-dropdown-appSwitcher"
						value={dropdownValue}
						onChange={params => setUser(params.value)}
						options={options}
						clearable={false}
					></Dropdown>
				</FormControl>
			</div>{' '}
		</KeyboardShortcutsProvider>
	);
};

export const HeaderV2KS = ({ ...args }) => {
	return (
		<KeyboardShortcutsProvider allShortcuts={headerShortcuts}>
			<HeaderV2 {...args} />
		</KeyboardShortcutsProvider>
	);
};

export const HeaderV2ALL = ({ ...args }) => {
	const options = [
		{ label: 'Pedro Agante Da Silva', id: '1' },
		{ label: 'Manuel Calvo Catalan', id: '2' },
		{ label: 'Florinel Maierean', id: '3' },
		{ label: 'Ionut Pistol', id: '4' },
		{ label: 'Enric Ruhi Velasco', id: '5' },
		{ label: 'Martin Augustinovic', id: '6' },
		{ label: 'Sara Martins', id: '7' },
	];

	const [loggedUserId, setLoggedUserId] = React.useState('1');
	const [loggedInUser, setLoggedInUser] = React.useState<UserData>({
		userId: '0',
		userName: '',
		allProjects: [],
		highlightedProjects: [],
	});
	const [dropdownValue, setDropdownValue] = React.useState([options[0]]);
	const [css] = useStyletron();

	var mock = new MockAdapter(axios);
	mock.onGet('/user', { params: { loggedUserId } }).reply(
		200,
		userData.find(user => user.userId.toString() === loggedUserId),
	);

	const setUser = data => {
		setDropdownValue(data);
		setLoggedUserId(data[0].id);
	};

	React.useEffect(() => {
		const fetchUsers = async () => {
			try {
				const result = await axios.get('/user', { params: { loggedUserId } });
				setLoggedInUser(result.data);
			} catch (e) {
				return [];
			}
		};

		fetchUsers();
	}, [loggedUserId]);

	return (
		<KeyboardShortcutsProvider allShortcuts={headerShortcuts} disableDefault disableManagement disableSpotlight>
			<HeaderV2all loggedInUser={loggedInUser} {...args} />
			<div className="p-m" style={{ position: 'relative', zIndex: '1' }}>
				<FormControl
					label={
						<>
							Select a <span className="regular">user</span>
						</>
					}
				>
					<Dropdown
						ControlContainerStyle={{ width: '300px' }}
						DropdownContainerStyle={{ width: '300px' }}
						className={css({ width: '300px' })}
						id="epo-dropdown-appSwitcher"
						value={dropdownValue}
						onChange={params => setUser(params.value)}
						options={options}
						clearable={false}
					></Dropdown>
				</FormControl>
			</div>
		</KeyboardShortcutsProvider>
	);
};

export const HeaderV2DisabledDefault = ({ ...args }) => {
	return (
		<KeyboardShortcutsProvider allShortcuts={headerShortcuts}>
			<HeaderV2 {...args} />
		</KeyboardShortcutsProvider>
	);
};
