// @ts-nocheck
import { ArgsTable, Primary, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import React, { useState } from 'react';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import SessionTabs from '../component/SessionTabs/SessionTabs';
import { examplesJson, infoDescription } from './config/DocsConfig';

export default {
	title: 'Navigation/SessionTabs',
	component: SessionTabs,
	argTypes: {
		activeItemId: { description: 'Item identifier of active tab.' },
		dropdownOptions: { description: 'JSON to configure the actions of each tab.' },
		contextMenuOptions: { description: 'JSON to configure the actions of each tab.' },
		allowCreate: { description: 'Flag to show or hide the create new tab button.' },
		allowEdit: { description: 'Flag to allow tab name changes.' },
		allowDnd: { description: 'Flag to allow tab order changes.' },
		items: { description: 'JSON to configure the tabs.' },
		createTab: {
			description:
				"This method is called when 'New Tab' button is pressed. It should update 'items' property with the new tab.",
		},
		activateTab: {
			description:
				"This method is called when user activates a different tab. It should update the 'activeItemId'.",
		},
		swapSession: {
			description:
				"This method is called when user changes the tabs order. It should update 'items' property with the new order.",
		},
		onDropdownAction: {
			description:
				'This method is called when user performs an action in a tab. It receives as argument the action itself and the tab identifier.',
		},
	},
	args: {
		activeItemId: '1',
		allowCreate: true,
		allowEdit: true,
		allowDnd: true,
		dropdownOptions: [
			{ label: 'Clone', actionId: 'clone' },
			{ label: 'Delete', actionId: 'delete' },
		],
		contextMenuOptions: [
			{ label: 'Clone', actionId: 'clone' },
			{ label: 'Delete', actionId: 'delete' },
			{ label: 'Dummy action', actionId: 'dummy' },
		],
		items: [
			{
				id: '0',
				name: 'Test tab 1',
				editName: newName => {
					handleNameChange(newName, '0');
				},
			},
			{
				id: '1',
				name: 'Test tab 2',
				editName: newName => {
					handleNameChange(newName, '1');
				},
			},
			{
				id: '2',
				name: 'Test tab 3',
				editName: newName => {
					handleNameChange(newName, '2');
				},
			},
		],
	},
	parameters: {
		...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, {}),
	},
};

export const PlaygroundLite = (args: any) => {
	const [tabs, setTabs] = useState([
		{
			id: '0',
			name: 'Test tab 1',
			editName: newName => {
				handleNameChange(newName, '0');
			},
		},
		{
			id: '1',
			name: 'Test tab 2',
			editName: newName => {
				handleNameChange(newName, '1');
			},
		},
		{
			id: '2',
			name: 'Test tab 3',
			disabled: true,
			editName: newName => {
				handleNameChange(newName, '2');
			},
		},
		{
			id: '3',
			name: 'Test tab 4',
			editName: newName => {
				handleNameChange(newName, '3');
			},
		},
	]);

	const [selectedTab, setSelectedTab] = useState(args.activeItemId);
	const dropdownOptions = args.dropdownOptions;
	const contextMenuOptions = args.contextMenuOptions;

	const swapElements = (index1, index2) => {
		setTabs(prevTabs => {
			const index1Tab = prevTabs[index1];
			prevTabs[index1] = prevTabs[index2];
			prevTabs[index2] = index1Tab;

			return prevTabs;
		});
	};

	const handleAction = (action, tabId) => {
		switch (action.item.actionId) {
			case 'clone':
				const selectedTab = tabs.find(tab => tab.id === tabId).name;
				const newCloneTabs = tabs.concat([{ id: tabs.length.toString(), name: selectedTab }]);
				setTabs(newCloneTabs);
				break;
			case 'delete':
				const newDeleteTabs = tabs.filter(tab => tab.id !== tabId);
				setTabs(newDeleteTabs);
				setSelectedTab(newDeleteTabs[0].id);
				break;
		}
	};

	const handleCreateTab = e => {
		const id = (tabs.length + 1).toString();
		const newTab = {
			id: tabs.length.toString(),
			name: `Test tab ${id}`,
			editName: newName => {
				handleNameChange(newName, id);
			},
		};
		const newTabs = tabs.concat([newTab]);
		setTabs(newTabs);
	};

	const handleNameChange = (newName, id) => {
		setTabs(prevTabs => {
			return prevTabs.map(tab => {
				if (tab.id === id) {
					return { ...tab, name: newName };
				} else {
					return tab;
				}
			});
		});
	};

	return (
		<div className="p-m">
			<SessionTabs
				activateTab={setSelectedTab}
				items={tabs}
				createTab={handleCreateTab}
				activeItemId={selectedTab.toString()}
				allowCreate={args.allowCreate}
				allowEdit={args.allowEdit}
				allowDnd={args.allowDnd}
				swapSession={swapElements}
				dropdownOptions={dropdownOptions}
				contextMenuOptions={contextMenuOptions}
				onDropdownAction={handleAction}
			/>
			<p>Content for {tabs.find(tab => tab.id == selectedTab)?.name}</p>
		</div>
	);
};
