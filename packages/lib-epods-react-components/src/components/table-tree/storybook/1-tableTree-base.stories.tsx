import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { TableTree as EpoTableTree } from '../../..';
import { Tag as EpoTag } from '../../..';
import { Client as Styletron } from 'styletron-engine-atomic';
export const engine = new Styletron({ prefix: 'epo-table-tree-' });

export default {
	title: 'TableTree',
};

const data = [
	{
		name: 'F23Q1/00',
		number: '100',
		tag: (
			<EpoTag closeable={false} type="solid" numberRed>
				5
			</EpoTag>
		),
		items: [
			{
				name: 'Search',
				number: '100',
				tag: (
					<EpoTag closeable={false} type="solid" numberRed>
						5
					</EpoTag>
				),
				allowed: true,
				items: [],
				onClick: () => alert('click!'),
			},
			{
				name: 'History',
				number: '100',
				tag: (
					<EpoTag closeable={false} type="solid" numberRed>
						8
					</EpoTag>
				),
				allowed: true,
				displayMode: 1,
				items: [
					{
						name: 'Non unity',
						number: '100',
						tag: (
							<EpoTag closeable={false} type="solid" numberRed>
								5
							</EpoTag>
						),
						allowed: false,
						displayMode: 0,
						items: [],
						onClick: () => alert('click!'),
					},
					{
						name: 'Other',
						number: '100',
						tag: (
							<EpoTag closeable={false} type="solid" numberRed>
								2
							</EpoTag>
						),
						allowed: false,
						displayMode: 1,
						items: [],
						onClick: () => alert('click!'),
					},
				],
			},
		],
	},
	{
		name: 'F23R2/00',
		number: '100',
		allowed: false,
		displayMode: 0,
		items: [],
		onClick: () => alert('click!'),
	},
	{
		name: 'F23Q2/00',
		number: '100',
		tag: (
			<EpoTag closeable={false} type="solid" numberRed>
				5
			</EpoTag>
		),
		allowed: false,
		displayMode: 0,
		items: [],
		onClick: () => alert('click!'),
	},
	{
		name: 'F23R1/00',
		number: '100',
		tag: (
			<EpoTag closeable={false} type="solid" numberRed>
				10
			</EpoTag>
		),
		allowed: false,
		displayMode: 1,
		items: [
			{
				name: 'Search',
				number: '100',
				tag: (
					<EpoTag closeable={false} type="solid" numberRed>
						5
					</EpoTag>
				),
				allowed: false,
				displayMode: 0,
				items: [],
				onClick: () => alert('click!'),
			},
			{
				name: 'History',
				number: '100',
				allowed: false,
				displayMode: 0,
				items: [],
				onClick: () => alert('click!'),
			},
		],
	},
];

storiesOf('TableTree', module).add('Basic Table Tree', () => (
	<StyletronProvider value={engine}>
		<div style={{ width: '70%' }}>
			<EpoTableTree
				headers={{
					items: ['name', 'number', 'tag'],
					sizes: '200px calc(100% - 250px) 50px',
				}}
				data={data}
				overflowX="auto"
			/>
		</div>
	</StyletronProvider>
));
