import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Icon } from '../../../Icon';
import { engine } from '../../../../../.storybook/StyletronEngine';
import { TreeView } from '../../';

export default {
	title: 'TreeView',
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

storiesOf('Navigation/TreeView', module).add('TreeView Checkbox', () => (
	<StyletronProvider value={engine}>
		<div style={{ maxWidth: '400px' }}>
			<TreeView initialData={data} checkbox />
		</div>
	</StyletronProvider>
));
