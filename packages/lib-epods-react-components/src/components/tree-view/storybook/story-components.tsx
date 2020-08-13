import React from 'react';
import { TreeView } from '../';

const initialData = [
	{
		id: 1,
		name: 'Projects',
		isExpanded: false,
		children: [
			{
				id: 2,
				name: 'EPO',
				isExpanded: false,
			},
		],
	},
	{
		id: 3,
		name: 'Projects',
		isExpanded: false,
		children: [
			{
				id: 4,
				name: 'Design System',
				isExpanded: false,
				children: [
					{
						id: 5,
						name: 'Dev',
						isExpanded: false,
					},
				],
			},
		],
	},
];

export const Demo = () => {
	return (
		<div style={{ width: '400px', marginLeft: '40px' }}>
			<TreeView initialData={initialData}></TreeView>
		</div>
	);
};
