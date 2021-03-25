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
				name: 'EPO- The purpose of these examples is to support teachers',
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
				name: 'Design System - The purpose of these examples is to support teachers',
				isExpanded: true,
				leftLabel: (
					<>
						<Icon icon="search"></Icon>
					</>
				),
				children: [
					{
						id: 5,
						name: 'Dev- The purpose of these examples is to support teachers',
						checked: true,
					},
				],
			},
		],
	},
];

storiesOf('ToMigrate/Navigation/TreeView', module).add('TreeView ellipsis', () => (
		<div style={{ maxWidth: '400px' }}>
			<TreeView initialData={data} />
		</div>
));
