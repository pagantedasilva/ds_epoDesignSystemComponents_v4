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
		isExpanded: true,
		children: [
			{
				id: 2,
				name: 'EPO',
				isExpanded: true,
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

storiesOf('ToMigrate/Navigation/TreeView', module).add('TreeView Bold', () => (
		<div style={{ maxWidth: '400px' }}>
			<TreeView initialData={data} bold={2} />
		</div>
));
