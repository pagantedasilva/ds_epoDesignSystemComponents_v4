import React from 'react';
import { storiesOf } from '@storybook/react';
import { Icon } from '../../../Icon';
import { TreeView } from '../../';

export default {
	title: 'toMigrate/TreeView',
	component: TreeView,
};

const data = [
	{
		id: 1,
		name: 'Projects',
		leftLabel: (
			<>
				<Icon icon="edit"></Icon>
			</>
		),
		children: [
			{
				id: 2,
				name: 'EPO',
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
		leftLabel: (
			<>
				<Icon icon="search"></Icon>
			</>
		),

		children: [
			{
				id: 4,
				name: 'Design System',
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

storiesOf('ToMigrate/Navigation/TreeView', module).add('TreeView Left Label', () => (
		<div style={{ maxWidth: '400px' }}>
			<TreeView initialData={data} />
		</div>
));
