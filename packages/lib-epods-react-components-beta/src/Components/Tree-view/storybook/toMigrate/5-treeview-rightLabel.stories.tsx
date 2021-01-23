import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Tag as EpoTag } from '../../../Tag';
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
		rightLabel: (
			<>
				<EpoTag closeable={false} kind="negative" variant="solid">
					1
				</EpoTag>
				<span>40</span>
			</>
		),
		children: [
			{
				id: 2,
				name: 'EPO',
				rightLabel: (
					<>
						<EpoTag closeable={false} kind="negative" variant="solid">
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
		rightLabel: (
			<>
				<EpoTag closeable={false} kind="negative" variant="solid">
					3
				</EpoTag>
				<span>100</span>
			</>
		),
		children: [
			{
				id: 4,
				name: 'Design System',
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

storiesOf('Navigation/TreeView', module).add('TreeView Right Label', () => (
	<StyletronProvider value={engine}>
		<div style={{ maxWidth: '400px' }}>
			<TreeView initialData={data} indentGuides />
		</div>
	</StyletronProvider>
));
