import React from 'react';
import { TreeView } from '../';

const initialData = [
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
			},
		],
	},
];

export const Demo = () => {
	return (
		<div style={{ width: '400px', marginLeft: '40px' }}>
			<TreeView bold={'1'} initialData={initialData}></TreeView>
		</div>
	);
};
