// @ts-nocheck
import { ArgsTable, Primary, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import React from 'react';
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
	return (
		<div className="p-m">
			<SessionTabs
				// ref={this.setSessionTabsRef}
				// activateTab={this.activateTab}
				items={[{id: "1", name: "TEST"}, {id: "2", name: "TSET"}]}
				itemsLength={0}
				// createTab={this.createSession}
				// activeItem={sessionIndex}
				// activeItemId={sessionId}
				// getShortcutCombination={preferencesStore.getShortcutCombination}
				// isNewSessionAllowed={this.state.isNewSessionAllowed}
				// sessionsCount={sessionStore.sessionsCount}
				// removeActiveSession={this.removeActiveSession}
				// cloneActiveSession={this.cloneActiveSession}
				// sessionTemplatesList={sessionStore.sessionTemplatesList}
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
				// swapSession={sessionStore.swapSession}
			/>
		</div>
	);
};
