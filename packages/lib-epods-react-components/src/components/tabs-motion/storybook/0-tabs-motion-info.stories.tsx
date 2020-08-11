import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Tabs } from '../index';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
export const engine = new Styletron({ prefix: 'epo-tabs-' });
import { Store } from '@sambego/storybook-state';
import DocTabs from '../doc';
import { Demo } from './story-components';

export default {
	title: 'Tabs Motion',
	component: Tabs,
};

storiesOf('Tabs Motion', module)
	.addParameters({
		info: {
			disable: false,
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
						allowed: true,
					},
					{
						content: 'Content Tab Link 001',
						value: '1',
						title: 'Tab Link 1',
						allowed: true,
					},
					{
						content: 'Content Tab Link 002',
						value: '2',
						title: 'Tab Link 2',
						allowed: true,
					},
				]}
				// eslint-disable-next-line react/no-children-prop
				children={undefined}
			></Tabs>
				);
			};`,
		},
	})
	.add('Tabs Motion info', () => (
		<StyletronProvider value={engine}>
			<Demo></Demo>
		</StyletronProvider>
	));
