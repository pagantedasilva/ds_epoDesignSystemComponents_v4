import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Tabs } from '../../index';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from '../../../../../.storybook/StyletronEngine';
import { Tab } from '../../../Tab-motion';

export const tabsMotionFillStory = {
	title: 'Tabs Motion',
	component: Tabs,
};

storiesOf('Navigation/Tabs Motion', module).add('Tabs Motion fill', () => (
	<StyletronProvider value={engine}>
		<Tabs fill={'fixed'}>
			<Tab title="One Flew Over the Cuckoo's Nest">Content 1</Tab>
			<Tab title="Three Billboards Outside Ebbing, Missouri">Content 2</Tab>
			<Tab title="Monty Python and the Holy Grail">Content 3</Tab>
			<Tab title="The Good, the Bad and the Ugly">Content 4</Tab>
		</Tabs>
	</StyletronProvider>
));
