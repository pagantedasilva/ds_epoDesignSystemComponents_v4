import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from '../../../../../.storybook/StyletronEngine';
import { TreeView } from '../../';

export default {
	title: 'TreeView',
	component: TreeView,
};
const data = [
	{
		id: 1,
		name: 'Menu option 1',
		isExpanded: true,
		children: [
			{
				id: 15,
				name: 'Menu option 1.1',
			},
			{
				id: 16,
				name: 'Menu option 1.2',
			},
			{
				id: 17,
				name: 'Menu option 1.3',
			},
			{
				id: 18,
				name: 'Menu option 1.4',
			},
		],
	},
	{
		id: 2,
		name: 'Menu option 2',
		isExpanded: true,
	},
	{
		id: 3,
		name: 'Menu Option 3',
		isExpanded: true,
		children: [
			{
				id: 4,
				name: 'Menu option 3.1',
				isExpanded: true,
				children: [
					{
						id: 5,
						name: 'Menu option 3.1.1',
					},
					{
						id: 6,
						name: 'Menu option 3.1.2',
					},
					{
						id: 7,
						name: 'Menu option 3.1.3',
					},
					{
						id: 8,
						name: 'Menu option 3.1.4',
					},
				],
			},
		],
	},
	{
		id: 10,
		name: 'Menu option 4',
		isExpanded: true,
	},
	{
		id: 12,
		name: 'Menu option 5',
		isExpanded: true,
	},
	{
		id: 13,
		name: 'Menu option 6',
		isExpanded: true,
		children: [
			{
				id: 25,
				name: 'Menu option 6.1',
				children: [
					{
						id: 36,
						name: 'Menu option 6.1.1',
						children: [
							{
								id: 45,
								name: 'Menu option 6.1.1.1',
							},
						],
					},
				],
			},
		],
	},
];
storiesOf('Navigation/TreeView', module).add('TreeView Tray Navigation', () => (
	<StyletronProvider value={engine}>
		<div style={{ maxWidth: '400px' }}>
			<TreeView initialData={data} trayNavigation />
		</div>
	</StyletronProvider>
));
