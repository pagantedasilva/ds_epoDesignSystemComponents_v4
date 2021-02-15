import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Tabs } from '../../index';


import { Tab } from '../../../Tab-motion';

export const tabsMotionActiveTabStory = {
	title: 'toMigrate/Tabs Motion',
	component: Tabs,
};

storiesOf('ToMigrate/Navigation/Tabs Motion', module).add('Tabs Motion default active tab', () => (
	<>
		<Tabs initTab={2}>
			<Tab title="First">Content 1</Tab>
			<Tab title="Second">Content 2</Tab>
			<Tab title="Third">Content 3</Tab>
		</Tabs>
	</>
));
