import * as React from 'react';
import { storiesOf } from '@storybook/react';
import { Tabs } from '../../index';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from '../../../../../.storybook/StyletronEngine';
import { Tab } from '../../../Tab-motion';

export const tabsMotionVerticalStory = {
	title: 'Tabs Motion',
	component: Tabs,
};

export const IconDemo = () => {
	return <i className="material-icons">open_in_new</i>;
};

storiesOf('Navigation/Tabs Motion', module).add('Tabs Motion vertical', () => (
	<StyletronProvider value={engine}>
		<h2>Vertical</h2>
		<Tabs orientation={'vertical'}>
			<Tab title="First">Content 1</Tab>
			<Tab title="Second">Content 2</Tab>
			<Tab title="Third">Content 3</Tab>
		</Tabs>
		<hr></hr>
		<h2>Icon + text</h2>
		<Tabs orientation={'vertical'}>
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
		<hr></hr>
		<h2>Vertical Reverse</h2>
		<Tabs orientation={'vertical'} reverse>
			<Tab title="First">Content 1</Tab>
			<Tab title="Second">Content 2</Tab>
			<Tab title="Third">Content 3</Tab>
		</Tabs>
		<hr></hr>
		<h2>Icon + text Reverse</h2>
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
	</StyletronProvider>
));
