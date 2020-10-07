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
	return (
		<i className="material-icons icon-s" style={{ paddingTop: '2px' }}>
			search
		</i>
	);
	return <Icon color="rgba(28, 46, 69, 0.61)" icon="search" />;
};

storiesOf('Navigation/Tabs Motion', module).add('Tabs Motion customizable slot', () => (
	<StyletronProvider value={engine}>
		<Tabs>
			<Tab title="001">Content 1</Tab>
			<Tab title="002" artwork={Demo}>
				Content 2
			</Tab>
			<Tab title="003">Content 3</Tab>
			<Tab title="004">Content 4</Tab>
			<Tab title="005">Content 5</Tab>
		</Tabs>
		<br />
		<br />
		<br />
		<h2>Props:</h2>
		&lt;Tabs&gt; &lt;Tab artwork=ReactNodeTag /&gt; &lt;/Tabs&gt;
	</StyletronProvider>
));
