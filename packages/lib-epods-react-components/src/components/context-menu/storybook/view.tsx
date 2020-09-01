import React, { useRef } from 'react';
import '../styles.scss';
import '../styles-theme.scss';
import { Icon } from 'components/icon/view';
import { ContextMenu } from 'primereact/contextmenu';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const Demo = (_props: any) => {
	const cm = useRef<any>(null);
	const items = [
		{
			label: 'File',
			items: [
				{
					label: 'New',
					items: [
						{
							label: 'ContextMenuProps',
						},
						{
							label: 'Video',
						},
					],
				},
				{
					label: 'Delete',
				},
				{
					separator: true,
				},
				{
					label: 'Export',
				},
			],
		},
		{
			label: 'Edit',
			items: [
				{
					label: 'Left',
				},
				{
					label: 'Right',
				},
				{
					label: 'Center',
				},
				{
					label: 'Justify',
				},
			],
		},
		{
			label: 'Users',
			items: [
				{
					label: 'New',
				},
				{
					label: 'Delete',
				},
				{
					label: 'Search',
					items: [
						{
							label: 'Filter',
							items: [
								{
									label: 'Print',
								},
							],
						},
						{
							label: 'List',
						},
					],
				},
			],
		},
		{
			label: 'Events',
			items: [
				{
					label: 'Edit',
					items: [
						{
							label: 'Save',
						},
						{
							label: 'Delete',
						},
					],
				},
				{
					label: 'Archieve',
					items: [
						{
							label: 'Remove',
						},
					],
				},
			],
		},
		{
			separator: true,
		},
		{
			label: 'Quit',
		},
	];

	return (
		<>
			<ContextMenu model={items} ref={cm} />
			<p onContextMenu={e => cm.current.show(e)}>Click me!</p>
		</>
	);
};
