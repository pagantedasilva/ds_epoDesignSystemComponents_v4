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
	
	const [tabs, setTabs] = useState([{id: "0", name: "TEST TAB 1"}, {id: "1", name: "TEST TAB 2"}, {id: "2", name: "TEST TAB 3"}]);
	const [selectedTab, setSelectedTab] = useState(1);

	const swapElements = (index1, index2) => {
		let newTabs = Array.from(tabs);
		let temp = newTabs[index1];
		newTabs[index1] = newTabs[index2];
		newTabs[index2] = temp;
		setTabs(newTabs);
	};

	return (
		<div className="p-m">
			<SessionTabs
				// ref={this.setSessionTabsRef}
				activateTab={setSelectedTab}
				items={tabs}
				itemsLength={tabs.length}
				// createTab={this.createSession}									// Adds new tab
				activeItem={selectedTab}
				activeItemId={selectedTab.toString()}
				// getShortcutCombination={preferencesStore.getShortcutCombination} // Shortcut to create a new tab.
				// isNewSessionAllowed={this.state.isNewSessionAllowed}				// Flag to indicate if new tabs are allowed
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
			/>
			{selectedTab == "0" && (
				<p style={{ color: "red" }}>Content for tab 1</p>
			)}
			{selectedTab == "1" && (
				<p style={{ color: "blue" }}>Content for tab 2</p>
			)}
			{selectedTab == "2" && (
				<p style={{ color: "green" }}>Content for tab 3</p>
			)}
		</div>
	);
};
