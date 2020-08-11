import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Tabs } from '../index';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from './0-tabs-motion-info.stories';
import { Tab } from '../../tab-motion';
import { DocTabs } from '../doc';
import { Icon } from 'components/icon';
export default {
	title: 'Tabs Motion',
	component: Tabs,
};

export const Demo = () => {
	return <Icon icon="search" />;
};

storiesOf('Tabs Motion', module)
	.addParameters({ info: { disable: true } })
	.add('Tabs Motion disable', () => (
		<StyletronProvider value={engine}>
			<Tabs disabled>
				<Tab title="001">Content 1</Tab>
				<Tab title="002">Content 2</Tab>
				<Tab title="003">Content 3</Tab>
				<Tab title="004">Content 4</Tab>
				<Tab title="005">Content 5</Tab>
			</Tabs>
			<br />
			<br />
			<br />
			<h2>Props:</h2>
			&lt;Tabs disabled &gt;
		</StyletronProvider>
	));
