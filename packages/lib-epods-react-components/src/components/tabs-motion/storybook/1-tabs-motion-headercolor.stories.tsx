import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Tabs } from '../index';
import { Provider as StyletronProvider } from 'styletron-react';
import { boolean, select, number } from '@storybook/addon-knobs';
import { engine } from './0-tabs-motion-info.stories';
import { DocTabs } from '../doc';
export default {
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
							title: 'Tab Link 0 Largo',
						},
						{
							content: 'Content Tab Link 001',
							value: '1',
							title: 'Tab Link 1',
						},
						{
							content: 'Content Tab Link 002',
							value: '2',
							title: 'Tab Link 2',
						},
					]}
				></Tabs>
			);
		};`,
		},
	})
	.add('Tabs Motion header background', () => (
		<StyletronProvider value={engine}>
			<Tabs
				headerColor
				items={[
					{
						content: 'Content Tab Link 000',
						value: '0',
						title: 'Tab Link 0 Largo',
					},
					{
						content: 'Content Tab Link 001',
						value: '1',
						title: 'Tab Link 1',
					},
					{
						content: 'Content Tab Link 002',
						value: '2',
						title: 'Tab Link 2',
					},
				]}
			></Tabs>
		</StyletronProvider>
	));
