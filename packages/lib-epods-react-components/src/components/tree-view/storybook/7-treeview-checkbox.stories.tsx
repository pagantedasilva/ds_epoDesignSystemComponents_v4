import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { TreeView } from '../../..';
import { Tag as EpoTag } from '../../..';
import { Icon } from '../../..';
import { engine } from './0-treeview-info.stories';

export default {
	title: 'TreeView',
	component: TreeView,
};

const initialData = [
	{
		id: 1,
		name: 'Projects',
		isExpanded: true,
		checked: true,
		leftLabel: (
			<>
				<Icon icon="check"></Icon>
			</>
		),
		children: [
			{
				id: 2,
				name: 'EPO',
				checked: true,
				isExpanded: false,
			},
		],
	},
	{
		id: 3,
		name: 'Projects',
		isExpanded: true,
		children: [
			{
				id: 4,
				name: 'Design System',
				isExpanded: true,
				leftLabel: (
					<>
						<Icon icon="search"></Icon>
					</>
				),
				children: [
					{
						id: 5,
						name: 'Dev',
						checked: true,
					},
				],
			},
		],
	},
];

storiesOf('TreeView', module)
	.addParameters({
		info: { disable: false, propTables: [TreeView], inline: false },
	})
	.add('TreeView Checkbox', () => (
		<StyletronProvider value={engine}>
			<div style={{ maxWidth: '400px' }}>
				<TreeView initialData={initialData} checkbox />
			</div>
		</StyletronProvider>
	));
