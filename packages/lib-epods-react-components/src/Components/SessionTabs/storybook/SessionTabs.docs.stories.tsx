// @ts-nocheck
import { ArgsTable, Primary, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import React, { useState } from 'react';
import { OpenInNew } from '../../../Icons/OpenInNew';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import SessionTabs from '../component/SessionTabs/SessionTabs';

export default {
	title: 'Navigation/SessionTabs',
	component: SessionTabs,
	argTypes: {},
	args: {
		story: 'prod',
	},
	parameters: {},
};

export const PlaygroundLite = (args: any) => {

	const [tabs, setTabs] = useState([
		{ id: "0", name: "TEST TAB 1", editName: (newName) => { handleNameChange(newName, "0") } },
		{ id: "1", name: "TEST TAB 2", editName: (newName) => { handleNameChange(newName, "1") } },
		{ id: "2", name: "TEST TAB 3", editName: (newName) => { handleNameChange(newName, "2") } },
	]);
	const [selectedTab, setSelectedTab] = useState(1);
	const dropdownOptions = [{ label: 'Clone', actionId: "clone" }, { label: 'Delete', actionId: "delete" }];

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
		const newTab = { id: tabs.length.toString(), name: `TEST TAB ${id}`, editName: (newName) => { handleNameChange(newName, id) } };
		const newTabs = tabs.concat([newTab]);
		setTabs(newTabs);
	}

	const handleNameChange = (newName, id) => {
		const updatedTabIndex = tabs.findIndex(tab => tab.id == id);
		let newTabs = Array.from(tabs);
		console.log(newName, id, newTabs, updatedTabIndex);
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
				// changeDefaultSessionTemplate={sessionStore.setDefaultTemplate}	// ¿?
				// navigateToDejavuFamily={this.navigateToDejavuFamily}				// ¿?
				// activeSessionId={applicationStore.activeSessionId}				// ¿?
				// onRunATopUp={applicationStore.drawersStore.runATopUp}			// ¿?
				// onEditATopUpSearchDate={											// ¿?
				// 	aTopUpModel.isCustomSearchDate
				// 		? aTopUpModel.showCustomSearchDateForm
				// 		: null
				// }
				// aTopUpSearchDate={												// ¿?
				// 	applicationStore.drawersStore.getDates(TIME_FORMAT.GUI)
				// 		.aprsSearchDate
				// }
				// eventsStore={smsEventsStore}										// ¿?
				swapSession={swapElements}
				dropdownOptions={dropdownOptions}
				onDropdownAction={handleAction}
			/>
			<p>Content for {tabs.find(tab => tab.id == selectedTab)?.name}</p>
		</div>
	);
};
