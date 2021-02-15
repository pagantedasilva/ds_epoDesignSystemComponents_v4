import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Tabs } from '../../';
import { Tab } from '../../../Tab-motion';

export const tabsMotionVerticalStory = {
	title: 'toMigrate/Tabs Motion',
	component: Tabs,
};

export const IconDemo = () => {
	return <i className="material-icons">open_in_new</i>;
};

storiesOf('ToMigrate/Navigation/Tabs Motion', module).add('Tabs Motion vertical reverse', () => (
	<>
		<Tabs orientation={'vertical'} reverse>
			<Tab title="First">Content 1</Tab>
			<Tab title="Second">Content 2</Tab>
			<Tab title="Third">Content 3</Tab>
		</Tabs>
	</>
));
