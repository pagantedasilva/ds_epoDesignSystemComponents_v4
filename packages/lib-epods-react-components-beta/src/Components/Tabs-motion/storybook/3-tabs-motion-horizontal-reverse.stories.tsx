import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Tabs } from '../index';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from './0-tabs-motion-info.stories';
import { Tab } from '../../Tab-motion';
import { select } from '@storybook/addon-knobs';

export const tabsMotionHzReverseStory = {
	title: 'Tabs Motion',
	component: Tabs,
};

storiesOf('Navigation/Tabs Motion', module).add('Tabs Motion horizontal reverse', () => (
	<StyletronProvider value={engine}>
		<Tabs
			reverse
			orientation={select(
				'orientation',
				{
					Vertical: 'vertical',
					Horizontal: 'horizontal',
				},
				'horizontal',
			)}
		>
			<Tab title="001">Content 1</Tab>
			<Tab title="002">Content 2</Tab>
			<Tab title="003">Content 3</Tab>
			<Tab title="004">Content 4</Tab>
		</Tabs>
	</StyletronProvider>
));
