import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Tabs } from '../../index';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from '../../../../../.storybook/StyletronEngine';
import { DocTabs } from '../../doc';

export const tabsMotionJsonStory = {
	title: 'Tabs Motion',
	component: Tabs,
};
storiesOf('Navigation/Tabs Motion', module)
	.addParameters({
		info: {
			propTables: [DocTabs],
			inline: true,
			source: false,
			text: `
		export const Demo = () => {
			return (
				<Tabs
					items={[
						{
							content: 'Content Tab Link 000',
							value: '0',
							title: 'First',
						},
						{
							content: 'Content Tab Link 001',
							value: '1',
							title: 'Second',
						},
						{
							content: 'Content Tab Link 002',
							value: '2',
							title: 'Third',
						},
					]}
				></Tabs>
			);
		};`,
		},
	})
	.add('Tabs Motion JSON', () => (
		<StyletronProvider value={engine}>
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
		</StyletronProvider>
	));
