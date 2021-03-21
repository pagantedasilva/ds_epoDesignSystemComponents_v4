import React, { FormEvent } from 'react';
import { DocTreeView as Treeview, IPropTypes } from './TreeviewDoc';
import '@epo/css-framework-alpha/lib/index.min.css';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { toggleIsExpanded, toggleIsSelected, TreeLabelInteractable } from '..';
import { TreeNode } from '../types';
import { Label } from '../view';
import { Checkbox } from '../../Checkbox';
import { Badge } from '../../Badge';
import { MIcon } from '../../Icon';

export default {
	title: 'Overlays/Treeview',
	component: Treeview,
	argTypes: {
		...getStorybookBaseTableConfig,
		'aria-attr': { table: { category: 'Root item properties' } },
	},
	parameters: {
		docs: {
			source: {
				// type: 'code' // It shows all code of story not only the button definition
			},
			description: {
				component: '',
			},
		},
	},
};

const treeData: TreeNode[] = [
	{
		id: 1,
		label: 'Projects',
		isExpanded: true,
		children: [
			{
				id: 2,
				label: 'project-1.docx',
			},
			{
				id: 3,
				label: 'project-2.docx',
			},
			{
				id: 4,
				label: 'Project 3',
				isExpanded: false,
				children: [
					{
						id: 5,
						label: 'project-3A.docx',
					},
					{
						id: 6,
						label: 'project-3B.docx',
					},
					{
						id: 7,
						label: 'project-3C.docx',
					},
				],
			},
		],
	},
	{
		id: 12,
		label: 'Reports',
		isExpanded: false,
	},
];

export const Info = ({ ...args }: IPropTypes) => {
	const [data, setData] = React.useState(treeData);
	return (
		<>
			<Treeview
				data={data}
				{...args}
				onToggle={node => {
					setData(prevData => toggleIsExpanded(prevData, node));
				}}
			></Treeview>
		</>
	);
};

export const Custom0 = ({ ...args }: IPropTypes) => {
	const [data, setData] = React.useState(treeData);
	return (
		<>
			<Treeview
				selectable
				data={data}
				{...args}
				indentGuides
				onToggle={node => {
					setData(prevData => toggleIsExpanded(prevData, node));
				}}
			></Treeview>
		</>
	);
};

export const Custom = ({ ...args }: IPropTypes) => {
	let val;
	const findVal = (array, key, value, children) => {
		array.forEach(element => {
			if (element[key] == value) {
				val = element;
				return true;
			}
			if (element[children]) {
				return findVal(element[children], key, value, children);
			}
		});

		return val;
	};
	const getLabel = (id: number, label: React.ReactNode, hasCheckbox: boolean, icon: string) => () => {
		const [value, setValue] = React.useState(findVal(data, 'id', id, 'children').isExpanded);

		const onChangeHandler = (e: FormEvent<HTMLInputElement>) => {
			setValue((e.target as HTMLInputElement).checked);
			e.preventDefault();
			e.stopPropagation();
		};
		return (
			<Label>
				<div
					style={{ display: 'flex', alignItems: 'center' }}
					onClick={
						hasCheckbox
							? e => {
									//console.log('data', findVal(data, 'id', id, 'children'));
									// const itemData = findVal(data, 'id', id, 'children');
									// setValue(itemData.isExapnded);
									e.stopPropagation();
							  }
							: undefined
					}
				>
					{hasCheckbox && (
						<Checkbox
							tabIndex={0}
							checked={findVal(data, 'id', id, 'children').isExpanded}
							onChange={(e: FormEvent<HTMLInputElement>) => onChangeHandler(e)}
						/>
					)}
					{icon && <MIcon icon={icon} className="mr-s" color="#5E7C8F" />}
					{label}
				</div>
				<div>
					100{' '}
					<Badge className="ml-s" theme="green">
						1
					</Badge>
				</div>
			</Label>
		);
	};

	const initialData: TreeNode[] = [
		{
			id: 1,
			label: getLabel(1, 'Node 1', false, 'home'),
			isExpanded: true,
			children: [
				{
					id: 2,
					label: getLabel(2, 'Child 1.1', true, 'home'),
				},
				{
					id: 3,
					label: getLabel(3, 'Child 1.2', true, 'home'),
				},
			],
		},
		{
			id: 4,
			label: getLabel(4, 'Node 2', false, 'home'),
			isExpanded: true,
			children: [
				{
					id: 5,
					label: getLabel(5, 'Child 2.1', true, 'home'),
				},
				{
					id: 6,
					label: getLabel(6, 'Child 2.2', true, 'home'),
					isExpanded: true,
					children: [
						{
							id: 7,
							label: getLabel(7, 'Grandchild 2.1', true, 'home'),
						},
						{
							id: 8,
							label: getLabel(8, 'Grandchild 2.2', true, 'home'),
						},
					],
				},
			],
		},
	];

	const [data, setData] = React.useState(initialData);

	return (
		<>
			<Treeview
				data={data}
				{...args}
				indentGuides
				onToggle={node => {
					setData(prevData => toggleIsExpanded(prevData, node));
				}}
			></Treeview>
			{JSON.stringify(findVal(data, 'id', 8, 'children'))}
		</>
	);
};

export const Custom2 = ({ ...args }: IPropTypes) => {
	const getLabelCheckbox = (label: React.ReactNode) => () => {
		const [value, setValue] = React.useState(false);
		const onChangeHandler = (e: FormEvent<HTMLInputElement>) => {
			setValue((e.target as HTMLInputElement).checked);
			e.persist();
		};
		return (
			<Label>
				<div style={{ flexGrow: 1 }}>
					<Checkbox
						tabIndex={0}
						checked={value}
						onChange={(e: FormEvent<HTMLInputElement>) => onChangeHandler(e)}
					>
						{label}
					</Checkbox>
				</div>
				<div>25 €</div>
			</Label>
		);
	};

	const initialData: TreeNode[] = [
		{
			id: 1,
			label: getLabelCheckbox('Node 1'),
			isExpanded: true,
			children: [
				{
					id: 2,
					label: getLabelCheckbox('Child 1.1'),
				},
				{
					id: 3,
					label: getLabelCheckbox('Child 1.2'),
				},
			],
		},
		{
			id: 4,
			label: getLabelCheckbox('Node 2'),
			isExpanded: true,
			children: [
				{
					id: 5,
					label: getLabelCheckbox('Child 2.1'),
				},
				{
					id: 6,
					label: getLabelCheckbox('Child 2.2'),
					isExpanded: true,
					children: [
						{
							id: 7,
							label: getLabelCheckbox('Grandchild 2.1'),
						},
						{
							id: 8,
							label: getLabelCheckbox('Grandchild 2.2'),
						},
					],
				},
			],
		},
	];

	const [data, setData] = React.useState(initialData);

	return (
		<>
			<Treeview
				data={data}
				{...args}
				indentGuides
				onToggle={node => {
					setData(prevData => toggleIsExpanded(prevData, node));
				}}
			></Treeview>
		</>
	);
};

export const Custom3 = ({ ...args }: IPropTypes) => {
	const getLabelCheckbox = (label: React.ReactNode) => () => {
		const [value, setValue] = React.useState(false);
		const onChangeHandler = (e: FormEvent<HTMLInputElement>) => {
			setValue((e.target as HTMLInputElement).checked);
			e.stopPropagation();
		};
		return (
			<TreeLabelInteractable>
				<Checkbox
					tabIndex={0}
					checked={value}
					onChange={(e: FormEvent<HTMLInputElement>) => onChangeHandler(e)}
				>
					{label}
				</Checkbox>
			</TreeLabelInteractable>
		);
	};

	const initialData: TreeNode[] = [
		{
			id: 1,
			label: getLabelCheckbox('Node 1'),
			isExpanded: true,
			children: [
				{
					id: 2,
					label: getLabelCheckbox('Child 1.1'),
				},
				{
					id: 3,
					label: getLabelCheckbox('Child 1.2'),
				},
			],
		},
		{
			id: 4,
			label: getLabelCheckbox('Node 2'),
			isExpanded: true,
			children: [
				{
					id: 5,
					label: getLabelCheckbox('Child 2.1'),
				},
				{
					id: 6,
					label: getLabelCheckbox('Child 2.2'),
					isExpanded: true,
					children: [
						{
							id: 7,
							label: getLabelCheckbox('Grandchild 2.1'),
						},
						{
							id: 8,
							label: getLabelCheckbox('Grandchild 2.2'),
						},
					],
				},
			],
		},
	];

	const [data, setData] = React.useState(initialData);

	return (
		<>
			<Treeview
				data={data}
				{...args}
				indentGuides
				onToggle={node => {
					setData(prevData => toggleIsExpanded(prevData, node));
				}}
				onSelect={node => {
					setData(prevData => toggleIsSelected(prevData, node));
				}}
			></Treeview>
		</>
	);
};
