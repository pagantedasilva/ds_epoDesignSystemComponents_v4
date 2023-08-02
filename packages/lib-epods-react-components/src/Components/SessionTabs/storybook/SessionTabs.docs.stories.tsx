// @ts-nocheck
import { ArgsTable, Primary, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import React, { useState } from 'react';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import SessionTabs from '../component/SessionTabs/SessionTabs';
import { examplesJson, infoDescription } from './config/DocsConfig'

export default {
	title: 'Navigation/SessionTabs',
	component: SessionTabs,
	argTypes: {
		activeItem: { description: "Item identifier of active tab." },
		dropdownOptions: { description: "JSON to configure the actions of each tab." },
		contextMenuOptions: { description: "JSON to configure the actions of each tab." },
		items: { description: "JSON to configure the tabs." },
		createTab: { description: "This method is called when 'New Tab' button is pressed. It should update 'items' property with the new tab." },
		activateTab: { description: "This method is called when user activates a different tab. It should update the 'activeItem'." },
		swapSession: { description: "This method is called when user changes the tabs order. It should update 'items' property with the new order." },
		onDropdownAction: { description: "This method is called when user performs an action in a tab. It receives as argument the action itself and the tab identifier." },
	},
	args: {
		activeItem: 1,
		dropdownOptions: [{ label: 'Clone', actionId: "clone" }, { label: 'Delete', actionId: "delete" }],
		contextMenuOptions: [{ label: 'Clone', actionId: "clone" }, { label: 'Delete', actionId: "delete" }, { label: 'Dummy action', actionId: "dummy" }],
		items: [
			{ id: "0", name: "Test tab 1", editName: (newName) => { handleNameChange(newName, "0") } },
			{ id: "1", name: "Test tab 2", editName: (newName) => { handleNameChange(newName, "1") } },
			{ id: "2", name: "Test tab 3", editName: (newName) => { handleNameChange(newName, "2") } },
		],
	},
	parameters: {
		...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, {})
	},
};

export const PlaygroundLite = (args: any) => {

	const [tabs, setTabs] = useState([
		{ id: "0", name: "Test tab 1", editName: (newName) => { handleNameChange(newName, "0") } },
		{ id: "1", name: "Test tab 2", editName: (newName) => { handleNameChange(newName, "1") } },
		{ id: "2", name: "Test tab 3", disabled: true, editName: (newName) => { handleNameChange(newName, "2") } },
		{ id: "3", name: "Test tab 4", editName: (newName) => { handleNameChange(newName, "2") } },
	]);
	const [selectedTab, setSelectedTab] = useState(args.activeItem);
	const dropdownOptions = args.dropdownOptions;
	const contextMenuOptions = args.contextMenuOptions;

	const swapElements = (index1, index2) => {
		let newTabs = Array.from(tabs);
		let temp = newTabs[index1];
		newTabs[index1] = newTabs[index2];
		newTabs[index2] = temp;
		setTabs(newTabs);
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
	}

	const handleCreateTab = (e) => {
		const id = (tabs.length + 1).toString();
		const newTab = { id: tabs.length.toString(), name: `Test tab ${id}`, editName: (newName) => { handleNameChange(newName, id) } };
		const newTabs = tabs.concat([newTab]);
		setTabs(newTabs);
	}

	const handleNameChange = (newName, id) => {
		const updatedTabIndex = tabs.findIndex(tab => tab.id == id);
		let newTabs = Array.from(tabs);
		newTabs[updatedTabIndex].name = newName;
		setTabs(newTabs);
	}

	return (
		<div className="p-m">
			<SessionTabs
				// ref={this.setSessionTabsRef}
				activateTab={setSelectedTab}
				items={tabs}
				itemsLength={tabs.length}
				createTab={handleCreateTab}											// Adds new tab
				activeItem={selectedTab}
				activeItemId={selectedTab.toString()}
				// getShortcutCombination={preferencesStore.getShortcutCombination} // Shortcut to create a new tab.
				isNewSessionAllowed={true}											// Flag to indicate if new tabs are allowed
				// sessionsCount={sessionStore.sessionsCount}						// Looks like it is only used to avoid deletion of tabs when only one is created. What's the difference between itemsLenght?
				// removeActiveSession={this.removeActiveSession}					// Remove tab
				// cloneActiveSession={this.cloneActiveSession}						// Clone tab
				// sessionTemplatesList={sessionStore.sessionTemplatesList}			// List of template tabs
				// changeDefaultSessionTemplate={sessionStore.setDefaultTemplate}	
				// navigateToDejavuFamily={this.navigateToDejavuFamily}				
				// activeSessionId={applicationStore.activeSessionId}				
				// onRunATopUp={applicationStore.drawersStore.runATopUp}			
				// onEditATopUpSearchDate={											
				// 	aTopUpModel.isCustomSearchDate
				// 		? aTopUpModel.showCustomSearchDateForm
				// 		: null
				// }
				// aTopUpSearchDate={												
				// 	applicationStore.drawersStore.getDates(TIME_FORMAT.GUI)
				// 		.aprsSearchDate
				// }
				// eventsStore={smsEventsStore}										
				swapSession={swapElements}
				dropdownOptions={dropdownOptions}
				contextMenuOptions={contextMenuOptions}
				onDropdownAction={handleAction}
			/>
			<p>Content for {tabs.find(tab => tab.id == selectedTab)?.name}</p>
		</div>
	);
};
