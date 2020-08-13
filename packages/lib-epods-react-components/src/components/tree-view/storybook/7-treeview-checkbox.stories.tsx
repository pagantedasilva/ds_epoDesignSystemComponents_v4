import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { TreeView } from '../../..';
import { Tag as EpoTag } from '../../..';
import { Icon } from '../../..';
import DocTreeView from '../doc';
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
		rightLabel: (
			<>
				<EpoTag closeable={false} type="solid" numberRed>
					1
				</EpoTag>
				<span>40</span>
			</>
		),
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
				rightLabel: (
					<>
						<EpoTag closeable={false} type="solid" numberRed>
							2
						</EpoTag>
						<span>80</span>
					</>
				),
			},
		],
	},
	{
		id: 3,
		name: 'Projects',
		isExpanded: true,
		rightLabel: (
			<>
				<EpoTag closeable={false} type="solid" numberRed>
					3
				</EpoTag>
				<span>100</span>
			</>
		),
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
				<TreeView initialData={initialData} indentGuides bold={2} checkbox />
			</div>
		</StyletronProvider>
	));
