import React from 'react';
import { storiesOf } from '@storybook/react';
import { TreeView } from '../../';

export default {
	title: 'toMigrate/TreeView',
	component: TreeView,
};

const data = [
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

storiesOf('ToMigrate/Navigation/TreeView', module).add('TreeView spacing', () => (
		<div style={{ maxWidth: '400px' }}>
			<TreeView initialData={data} onToggle={(node: any) => console.log(node)} spacing="mt-xl" />
		</div>
));
