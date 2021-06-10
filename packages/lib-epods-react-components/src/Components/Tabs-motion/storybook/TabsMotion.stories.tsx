import React, { useState } from 'react';
import { DocTabs as Tabs, IPropTypes } from './TabsMotionDoc';
import '@epo/css-framework/lib/index.min.css';
import { useStyletron } from '../../../Themes';
import { FormControl } from '../../Form-control';
import { Tab } from '../../Tab-motion';
import { MIcon } from '../../Icon';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';

export default {
	title: 'Navigation/Tabs',
	component: Tabs,
	argTypes: {
		disabled: { table: { category: 'Theme and layout' } },
		reverse: { table: { category: 'Theme and layout' } },
		headerColor: { table: { category: 'Theme and layout' } },
		fill: { table: { category: 'Theme and layout' } },
		orientation: { table: { category: 'Theme and layout' } },
		arrows: { table: { category: 'Theme and layout' } },
		fitTabs: { table: { category: 'Theme and layout' } },
		children: { table: { category: 'Content' } },
		items: { table: { category: 'Content' } },
		activeKey: { table: { category: 'Control' } },
		initTab: { table: { category: 'Control' } },
		onChange: { table: { category: 'Events' } },
		renderAll: { table: { disable: true } },
		id: { table: { category: 'Root item properties' } },
		...getStorybookBaseTableConfig,
	},
	parameters: {
		actions: {
			//argTypesRegex: '^on.*',
			//handles: ['mouseover', 'click .btn'],
		},
		docs: {
			source: {
				// type: 'code' // It shows all code of story not only the button definition
			},
			description: {
				component: '',
			},
		},
	},
};

export const Info = (args: IPropTypes) => {
	const [value, setValue] = useState(true);
	return (
		<Tabs>
			<Tab title="First">Content 1</Tab>
			<Tab title="Second">Content 2</Tab>
			<Tab title="Third">Content 3</Tab>
		</Tabs>
	);
};
export const Icon = (args: IPropTypes) => {
	const [value, setValue] = useState(true);
	return (
		<Tabs>
			<Tab title="First" artwork={() => <MIcon icon="open_in_new" size="1.8rem" />}>
				Content 1
			</Tab>
			<Tab title="Second" artwork={() => <MIcon icon="open_in_new" size="1.8rem" />}>
				Content 2
			</Tab>
			<Tab title="Third" artwork={() => <MIcon icon="open_in_new" size="1.8rem" />}>
				Content 3
			</Tab>
		</Tabs>
	);
};
export const HeaderColor = (args: IPropTypes) => {
	const [value, setValue] = useState(true);
	return (
		<Tabs
			headerColor
			items={[
				{
					content: 'Content Tab Link 000',
					value: '0',
					title: 'First',
				},
				{
					content: 'Content Tab Link 001',
					value: '1',
					title: 'Second',
				},
				{
					content: 'Content Tab Link 002',
					value: '2',
					title: 'Third',
				},
			]}
		></Tabs>
	);
};
export const Vertical = (args: IPropTypes) => {
	const [value, setValue] = useState(true);
	return (
		<Tabs orientation={'vertical'}>
			<Tab title="First" artwork={() => <MIcon icon="open_in_new" size="1.8rem" />}>
				Content 1
			</Tab>
			<Tab title="Second" artwork={() => <MIcon icon="open_in_new" size="1.8rem" />}>
				Content 2
			</Tab>
			<Tab title="Third" artwork={() => <MIcon icon="open_in_new" size="1.8rem" />}>
				Content 3
			</Tab>
		</Tabs>
	);
};
export const Reverse = (args: IPropTypes) => {
	const [value, setValue] = useState(true);
	return (
		<Tabs reverse>
			<Tab title="First">Content 1</Tab>
			<Tab title="Second">Content 2</Tab>
			<Tab title="Third">Content 3</Tab>
		</Tabs>
	);
};
export const DefaultActive = (args: IPropTypes) => {
	const [value, setValue] = useState(true);
	return (
		<Tabs initTab={2}>
			<Tab title="First">Content 1</Tab>
			<Tab title="Second">Content 2</Tab>
			<Tab title="Third">Content 3</Tab>
		</Tabs>
	);
};
export const FillSpace = (args: IPropTypes) => {
	const [value, setValue] = useState(true);
	return (
		<Tabs fill={'fixed'}>
			<Tab title="One Flew Over the Cuckoo's Nest">Content 1</Tab>
			<Tab title="Three Billboards Outside Ebbing, Missouri">Content 2</Tab>
			<Tab title="Monty Python and the Holy Grail">Content 3</Tab>
			<Tab title="The Good, the Bad and the Ugly">Content 4</Tab>
		</Tabs>
	);
};

export const JsonDefinition = (args: IPropTypes) => {
	const [value, setValue] = useState(true);
	return (
		<Tabs
			items={[
				{
					content: 'Content Tab 0',
					value: '0',
					title: 'First',
				},
				{
					content: 'Content Tab 1',
					value: '1',
					title: 'Second',
				},
				{
					content: 'Content Tab 2',
					value: '2',
					title: 'Third',
				},
			]}
		></Tabs>
	);
};

export const fitTabs = () => {
	return (
		<Tabs fitTabs>
			<Tab title="First">Content 1</Tab>
			<Tab title="Second">Content 2</Tab>
			<Tab title="Third">Content 3</Tab>
		</Tabs>
	);
};
