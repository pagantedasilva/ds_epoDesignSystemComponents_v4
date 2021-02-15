import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Tabs } from '../../';
import { Tab } from '../../../Tab-motion';

export const tabsMotionHeaderColorStory = {
	title: 'toMigrate/Tabs Motion',
	component: Tabs,
};
storiesOf('ToMigrate/Navigation/Tabs Motion', module)
	.add('Tabs Motion header background', () => (
		<>
			<Tabs
				headerColor
				items={[
					{
						content: 'Content Tab Link 000',
						value: '0',
						title: 'toMigrate/First',
					},
					{
						content: 'Content Tab Link 001',
						value: '1',
						title: 'toMigrate/Second',
					},
					{
						content: 'Content Tab Link 002',
						value: '2',
						title: 'toMigrate/Third',
					},
				]}
			></Tabs>
		</>
	));
