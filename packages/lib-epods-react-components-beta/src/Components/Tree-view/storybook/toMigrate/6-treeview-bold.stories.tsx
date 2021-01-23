import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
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

storiesOf('Navigation/TreeView', module).add('TreeView Bold', () => (
	<StyletronProvider value={engine}>
		<div style={{ maxWidth: '400px' }}>
			<TreeView initialData={data} bold={2} />
		</div>
	</StyletronProvider>
));
