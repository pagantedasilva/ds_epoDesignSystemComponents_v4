import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Tabs } from '../index';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from './0-tabs-motion-info.stories';
import { Tab } from '../../Tab-motion';

export const tabsMotionBaseStory = {
	title: 'Tabs Motion',
	component: Tabs,
};
storiesOf('Navigation/Tabs Motion', module).add('Tabs', () => (
	<StyletronProvider value={engine}>
		<Tabs>
			<Tab title="First">Content 1</Tab>
			<Tab title="Second">Content 2</Tab>
			<Tab title="Third">Content 3</Tab>
		</Tabs>
	</StyletronProvider>
));
