import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Tabs } from '../index';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from './0-tabs-motion-info.stories';
import { Tab } from '../../Tab-motion';
import { Icon } from '../../Icon';

export const tabsMotionSpacingStory = {
	title: 'Tabs Motion',
	component: Tabs,
};

export const Demo = () => {
	return <Icon icon="search" />;
};

storiesOf('Spacing|Navigation/Tabs Motion', module).add('Tabs Motion spacing', () => (
	<StyletronProvider value={engine}>
		<Tabs spacing="m-xl">
			<Tab title="001">Content 1</Tab>
			<Tab title="002">Content 2</Tab>
			<Tab title="003">Content 3</Tab>
			<Tab title="004">Content 4</Tab>
			<Tab title="005">Content 5</Tab>
		</Tabs>
	</StyletronProvider>
));
