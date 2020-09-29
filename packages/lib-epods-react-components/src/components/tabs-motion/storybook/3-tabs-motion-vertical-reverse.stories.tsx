import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Tabs } from '../index';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from './0-tabs-motion-info.stories';
import { Tab } from '../../tab-motion';
import { DocTabs } from '../doc';
export default {
	title: 'Tabs Motion',
	component: Tabs,
};

storiesOf('Navigation/Tabs Motion/Examples', module).add('Tabs Motion vertical reverse', () => (
	<StyletronProvider value={engine}>
		<Tabs orientation={'vertical'} reverse>
			<Tab title="001">Content 1</Tab>
			<Tab title="002">Content 2</Tab>
			<Tab title="003">Content 3</Tab>
			<Tab title="004">Content 4</Tab>
		</Tabs>
		<br />
		<br />
		<br />
		<h2>Props:</h2>
		&lt;Tabs orientation=vertical /&gt;
	</StyletronProvider>
));
