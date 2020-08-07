import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
export const engine = new Styletron({ prefix: 'epo-treeview-' });
import { TreeView } from '../../..';
import { Tag as EpoTag } from '../../..';

export default {
	title: 'TreeView',
	component: TreeView,
};

const initialData: any[] = [
	{
		id: 1,
		name: 'Projects',
		extraLabel: (
			<>
				<EpoTag closeable={false} type="solid" numberRed>
					5
				</EpoTag>
				<span>100</span>
			</>
		),
		isExpanded: true,
		children: [
			{
				id: 2,
				name: 'EPO',
			},
			{
				id: 3,
				name: 'Design System',
				extraLabel: (
					<>
						<EpoTag closeable={false} type="solid" numberRed>
							4
						</EpoTag>
						<span>66</span>
					</>
				),
			},
			{
				id: 4,
				name: 'Project 3',
				isExpanded: false,
				children: [
					{
						id: 5,
						name: 'Project-3A',
						children: [
							{
								id: 22,
								name: 'project-3A-33.docx',
								extraLabel: (
									<>
										<EpoTag closeable={false} type="solid" numberRed>
											3
										</EpoTag>
										<span>33000</span>
									</>
								),
							},
							{
								id: 23,
								name: 'project-3A-34.docx',
								extraLabel: (
									<>
										<EpoTag closeable={false} type="solid" numberRed>
											3
										</EpoTag>
										<span>34</span>
									</>
								),
							},
						],
					},
					{
						id: 6,
						name: 'project-3B.docx',
					},
					{
						id: 7,
						name: 'project-3C.docx',
					},
				],
			},
			{
				id: 8,
				name: 'project-4.docx',
			},
			{
				id: 9,
				name: 'Project 5',
				isExpanded: false,
				children: [
					{
						id: 10,
						name: 'project-5A.docx',
					},
					{
						id: 11,
						name: 'project-5B.docx',
					},
				],
			},
		],
	},
	{
		id: 12,
		name: 'Reports',
		isExpanded: false,
		children: [
			{
				id: 13,
				name: 'report-1',
				isExpanded: false,
				children: [
					{
						id: 14,
						name: 'report-1A.docx',
					},
					{
						id: 15,
						name: 'report-1B.docx',
					},
				],
			},
			{
				id: 16,
				name: 'report-2',
				isExpanded: false,
				children: [
					{
						id: 17,
						name: 'report-2A.docx',
					},
					{
						id: 18,
						name: 'report-2B.docx',
					},
				],
			},
			{
				id: 19,
				name: 'report-3',
				isExpanded: false,
				children: [
					{
						id: 20,
						name: 'report-3A.docx',
					},
					{
						id: 21,
						name: 'report-3B.docx',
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
	.add('TreeView Custom Label', () => (
		<StyletronProvider value={engine}>
			<div style={{ maxWidth: '400px' }}>
				<TreeView data={initialData} />
			</div>
		</StyletronProvider>
	));
