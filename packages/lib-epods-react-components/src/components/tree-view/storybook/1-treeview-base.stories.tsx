import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { TreeView } from '../../..';
import { engine } from './0-treeview-info.stories';

export default {
	title: 'TreeView',
	component: TreeView,
};

const initialData = [
	{
		id: 1,
		name: 'Projects',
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
		children: [
			{
				id: 4,
				name: 'Design System',
				children: [
					{
						id: 56,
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
	.add('TreeView base', () => (
		<StyletronProvider value={engine}>
			<div style={{ maxWidth: '400px' }}>
				<TreeView initialData={initialData} onToggle={(node: any) => console.log(node)}></TreeView>
			</div>
		</StyletronProvider>
	));
