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
			<SessionTabs />
		</div>
	);
};
