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

storiesOf('Tabs Motion', module)
	.addParameters({ info: { disable: true } })
	.add('Tabs Motion arrows', () => (
		<StyletronProvider value={engine}>
			<div style={{ width: '400px' }}>
				<Tabs arrows>
					<Tab title="001">Content 1</Tab>
					<Tab title="002">Content 2</Tab>
					<Tab title="003">Content 3</Tab>
					<Tab title="long tab text, the tabs fits to the content">Content 4</Tab>
					<Tab title="005">Content 5</Tab>
					<Tab title="006">Content 6</Tab>
					<Tab title="007">Content 7</Tab>
					<Tab title="008">Content 8</Tab>
					<Tab title="009">Content 9</Tab>
					<Tab title="010">Content 10</Tab>
					<Tab title="011">Content 11</Tab>
					<Tab title="012">Content 12</Tab>
					<Tab title="013">Content 13</Tab>
					<Tab title="014">Content 14</Tab>
					<Tab title="015">Content 15</Tab>
					<Tab title="016">Content 16</Tab>
					<Tab title="017">Content 17</Tab>
					<Tab title="018">Content 18</Tab>
				</Tabs>
			</div>
			<br />
			<br />
			<br />
			<h2>Props:</h2>
			&lt;Tabs arrows=true /&gt;
		</StyletronProvider>
	));
