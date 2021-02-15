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

storiesOf('ToMigrate/Navigation/Tabs Motion', module).add('Tabs Motion vertical icons reverse', () => (
	<>
		<Tabs orientation={'vertical'} reverse>
			<Tab title="First" artwork={IconDemo}>
				Content 1
			</Tab>
			<Tab title="Second" artwork={IconDemo}>
				Content 2
			</Tab>
			<Tab title="Third" artwork={IconDemo}>
				Content 3
			</Tab>
		</Tabs>
	</>
));
