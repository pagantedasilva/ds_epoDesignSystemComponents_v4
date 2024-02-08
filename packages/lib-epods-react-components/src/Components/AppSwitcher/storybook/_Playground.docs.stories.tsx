import { ArgsTable, Primary, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import axios from 'axios';
import MockAdapter from 'axios-mock-adapter';
import React, { useEffect, useState } from 'react';
import { AppSwitcher } from '..';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { Button } from '../../Button';
import { Drawer } from '../../Drawer';
import { Dropdown } from '../../Dropdown';
import { userData } from '../../Header-next/storybook/mockData';
import { UserData } from '../../Header-next/types';
import { argTypes } from './config/argTypes';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { H3 } from '../../Typography';

export default {
	title: 'EPO/AppSwitcher',
	component: AppSwitcher,
	// argTypes: argTypes,
	args: {
		story: 'prod',
	},
	parameters: {
		...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
		design: {
			type: 'figma',
			url:
				'https://www.figma.com/file/G8ETrMXjwxDN4N7c77myNZ/3.1-App-switcher?type=design&mode=design&t=9d9jElMibGQrkTSl-0',
		},
	},
};

export const PlaygroundLite = () => {
	const options = [
		{ label: 'Pedro Agante Da Silva', id: '1' },
		{ label: 'Manuel Calvo Catalan', id: '2' },
		{ label: 'Florinel Maierean', id: '3' },
		{ label: 'Ionut Pistol', id: '4' },
		{ label: 'Enric Ruhi Velasco', id: '5' },
		{ label: 'Martin Augustinovic', id: '6' },
		{ label: 'Sara Martins', id: '7' },
	];

	const [openDrawer, setOpenDrawer] = useState(false);
	const [loggedUserId, setLoggedUserId] = React.useState('1');
	const [loggedInUser, setLoggedInUser] = React.useState<UserData>(
		userData.find(user => user.userId.toString() === loggedUserId)!,
	);
	const [dropdownValue, setDropdownValue] = React.useState([options[0]]);

	const spanRef = React.useRef(null);

	const mock = new MockAdapter(axios);
	mock.onGet('/user', { params: { loggedUserId } }).reply(
		200,
		userData.find(user => user.userId.toString() === loggedUserId),
	);

	useEffect(() => {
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

	const setUser = data => {
		setDropdownValue(data);
		setLoggedUserId(data[0].id);
	};

	const onUserStateChange = newUserData => {
		console.log(newUserData);
	};

	return (
		<div className="p-m">
			<div className="d-flex">
				<Button className="mr-l ml-l" onClick={() => setOpenDrawer(true)}>
					Open AppSwitcher Drawer
				</Button>
				<Dropdown
					id="epo-dropdown-appSwitcher"
					value={dropdownValue}
					onChange={params => setUser(params.value)}
					options={options}
					clearable={false}
				></Dropdown>
			</div>
			{{ loggedInUser } ? (
				<div>
					<AppSwitcher
						userData={loggedInUser}
						isDraggable={true}
						onStateChange={newUserData => onUserStateChange(newUserData)}
					></AppSwitcher>
				</div>
			) : null}
			<Drawer
				noLateralMargins
				mountNode={spanRef?.current || undefined}
				maintitle={
					// 	<div className="p-m d-flex justify-content-between align-items-center border-bottom">
					// 	<p className="h3 m-0">Apps and services</p>
					// 	<Close style={{ cursor: 'pointer' }} size="small" onClick={() => setOpenDrawer(false)}></Close>
					// </div>
					<>
						<p className="h3 pl-m mt-xs mb-0 pb-m border-bottom">Apps and services</p>
					</>
				}
				showBackdrop
				anchor="right"
				isOpen={openDrawer}
				onClose={() => {
					setOpenDrawer(false);
				}}
			>
				<AppSwitcher
					userData={loggedInUser}
					isDraggable={true}
					onStateChange={newUserData => onUserStateChange(newUserData)}
				></AppSwitcher>
			</Drawer>
			<div ref={spanRef}></div>
		</div>
	);
};
