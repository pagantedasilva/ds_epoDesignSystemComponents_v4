import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Tabs } from '../../index';


import { Tab } from '../../../Tab-motion';
import { Icon } from '../../../Icon';

export const tabsMotionDisabledStory = {
	title: 'toMigrate/Tabs Motion',
	component: Tabs,
};

export const Demo = () => {
	return <Icon icon="search" />;
};

storiesOf('ToMigrate/Navigation/Tabs Motion', module).add('Tabs Motion disable', () => (
	<>
		<Tabs disabled>
			<Tab title="First">Content 1</Tab>
			<Tab title="Second">Content 2</Tab>
			<Tab title="Third">Content 3</Tab>
		</Tabs>
	</>
));
