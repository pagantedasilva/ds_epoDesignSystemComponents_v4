import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Tabs } from '../../';
import { Tab } from '../../../Tab-motion';

export const tabsMotionJsonStory = {
	title: 'Tabs Motion',
	component: Tabs,
};
storiesOf('Navigation/Tabs Motion', module)
	.add('Tabs Motion JSON', () => (
		<>
			<Tabs
				items={[
					{
						content: 'Content Tab 0',
						value: '0',
						title: 'First',
					},
					{
						content: 'Content Tab 1',
						value: '1',
						title: 'Second',
					},
					{
						content: 'Content Tab 2',
						value: '2',
						title: 'Third',
					},
				]}
			></Tabs>
		</>
	));
