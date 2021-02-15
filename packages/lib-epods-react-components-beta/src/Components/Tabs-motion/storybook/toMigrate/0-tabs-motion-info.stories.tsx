import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Tabs } from '../../';
import { Tab } from '../../../Tab-motion';

export const tabsMotionInfoStory = {
	title: 'toMigrate/Tabs Motion',
	component: Tabs,
};
storiesOf('ToMigrate/Doc|Navigation', module)
	.add('Tabs', () => (
		<>
			<Tabs>
				<Tab title="First">Content 1</Tab>
				<Tab title="Second">Content 2</Tab>
				<Tab title="Third">Content 3</Tab>
			</Tabs>
		</>
	));
