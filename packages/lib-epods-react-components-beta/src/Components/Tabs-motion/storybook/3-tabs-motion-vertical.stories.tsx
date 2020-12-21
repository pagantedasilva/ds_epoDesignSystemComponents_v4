import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Tabs } from '../index';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from './0-tabs-motion-info.stories';
import { Tab } from '../../Tab-motion';

export const tabsMotionVerticalStory = {
	title: 'Tabs Motion',
	component: Tabs,
};

storiesOf('Navigation/Tabs Motion', module).add('Tabs Motion vertical', () => (
	<StyletronProvider value={engine}>
		<Tabs orientation={'vertical'}>
			<Tab title="001">Content 1</Tab>
			<Tab title="002">Content 2</Tab>
			<Tab title="003">Content 3</Tab>
			<Tab title="004">Content 4</Tab>
		</Tabs>
	</StyletronProvider>
));
