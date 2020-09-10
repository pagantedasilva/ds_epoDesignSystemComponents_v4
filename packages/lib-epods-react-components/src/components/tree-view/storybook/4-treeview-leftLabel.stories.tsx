import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { TreeView, Icon } from '../../..';
import { Tag as EpoTag } from '../../..';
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
		leftLabel: (
			<>
				<Icon icon="edit"></Icon>
			</>
		),
		children: [
			{
				id: 2,
				name: 'EPO',
				isExpanded: true,
				leftLabel: (
					<>
						<Icon icon="menu"></Icon>
					</>
				),
			},
		],
	},
	{
		id: 3,
		name: 'Projects',
		isExpanded: true,
		leftLabel: (
			<>
				<Icon icon="search"></Icon>
			</>
		),

		children: [
			{
				id: 4,
				name: 'Design System',
				isExpanded: true,
				leftLabel: (
					<>
						<Icon icon="warning"></Icon>
					</>
				),
				children: [
					{
						id: 5,
						name: 'Dev',
						leftLabel: (
							<>
								<Icon icon="edit"></Icon>
							</>
						),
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
	.add('TreeView Left Label', () => (
		<StyletronProvider value={engine}>
			<div style={{ maxWidth: '400px' }}>
				<TreeView initialData={initialData} indentGuides />
			</div>
		</StyletronProvider>
	));
