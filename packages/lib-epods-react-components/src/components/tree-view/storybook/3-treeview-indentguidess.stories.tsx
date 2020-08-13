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
		children: [
			{
				id: 2,
				name: 'EPO',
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
				children: [
					{
						id: 5,
						name: 'Dev',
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
	.add('TreeView Indent Guides', () => (
		<StyletronProvider value={engine}>
			<div style={{ maxWidth: '400px' }}>
				<TreeView initialData={initialData} indentGuides></TreeView>
			</div>
		</StyletronProvider>
	));
