import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Tabs } from '../index';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
export const engine = new Styletron({ prefix: 'epo-tabs-' });
import DocTabs from '../doc';
import { Tab } from '../../Tab-motion';

export const tabsMotionInfoStory = {
	title: 'Tabs Motion',
	component: Tabs,
};
storiesOf('Doc|Navigation', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [DocTabs],
			inline: true,
			source: false,
			text: `
		export const Demo = () => {
			return (
				<Tabs>
					<Tab title="First">Content 1</Tab>
					<Tab title="Second">Content 2</Tab>
					<Tab title="Third">Content 3</Tab>
				</Tabs>
			);
		};`,
		},
	})
	.add('Tabs', () => (
		<StyletronProvider value={engine}>
			<Tabs>
				<Tab title="First">Content 1</Tab>
				<Tab title="Second">Content 2</Tab>
				<Tab title="Third">Content 3</Tab>
			</Tabs>
		</StyletronProvider>
	));
