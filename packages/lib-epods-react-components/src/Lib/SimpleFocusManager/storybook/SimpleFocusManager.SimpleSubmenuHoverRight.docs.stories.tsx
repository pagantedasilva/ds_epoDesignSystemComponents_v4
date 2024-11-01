import React from 'react';
import { Input } from '../../../Components/Input/index';

import { ArgsTable, PRIMARY_STORY, Primary } from '@storybook/addon-docs';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';

import { SubList } from '../../../Components/ItemList/components/SubItems';
import { useSimpleFocusManager } from '../index';
import { Item } from '../../../Components/ItemList/components/Item';
import { useSelectHandler } from '../../../Components/ItemList/components/Utils';

export default {
	title: 'Navigation/ItemList/Submenu On Hover Right',
	component: Input,
	argTypes: {},
	args: {
		story: 'prod',
	},
	parameters: {
		experimental: true,
		...Decorator(Primary, ArgsTable, PRIMARY_STORY, [], {}, {}),
	},
};

export const SubmenuOnHoverRight = () => {
	const { handleKeyDown, setupParent, itemFlag, parentRef, inputRef } = useSimpleFocusManager({ xaxisarrows: false });
	const { selectedOption, setSelectedOption, onClickHandler } = useSelectHandler();

	const items = [
		{
			id: '0.1',
			label: 'Item 001',
		},
		{
			id: '0.2',
			label: 'Item 002',
			actions: [
				{
					icon: 'apps',
					onClick: (e) => {
						alert('action 0.2a');
					},
					'aria-label': 'Apps action',
				},
				{
					icon: 'home',
					onClick: (e) => {
						alert('action 0.2b');
					},
					'aria-label': 'Home action',
				},
			],
		},
		{
			id: '0.3',
			label: 'Item 003',
			openOnHover: true,
			isParent: true,
			anchored: 'right',
			subitems: [
				{
					id: '0.3.1.1',
					label: 'Subitem 101',
				},
				{
					id: '0.3.1.2',
					label: 'Subitem 102',
					openOnHover: true,
					isParent: true,
					subitems: [
						{
							id: '0.3.2.1',
							label: 'Subitem 201',
						},
						{
							id: '0.3.2.2',
							label: 'Subitem 202',
							actions: [
								{
									icon: 'apps',
									onClick: (e) => {
										alert('action 2.1a');
									},
									'aria-label': 'Apps action',
								},
								{
									icon: 'home',
									onClick: (e) => {
										alert('action 2.2b');
									},
									'aria-label': 'Home action',
								},
							],
						},
					],
				},
			],
		},
		{
			id: '0.4',
			label: 'Item 004',
			openOnHover: true,
			isParent: true,
			anchored: 'right',
			subitems: [
				{
					id: '0.4.1.1',
					label: 'Subitem 101',
				},
				{
					id: '0.4.1.2',
					label: 'Subitem 102',
					openOnHover: true,
					isParent: true,
					anchored: 'right',
					subitems: [
						{
							id: '0.4.2.1',
							label: 'Subitem _____ 201',
						},
						{
							id: '0.4.2.2',
							label: 'Subitem _____ 202',
							openOnHover: true,
							isParent: true,
							subitems: [
								{
									id: '0.4.2.2.1',
									label: 'Subitem _____ 2021',
								},
								{
									id: '0.4.2.2.2',
									label: 'Subitem _____ 202.2',
								},
							],
						},
					],
				},
				{
					id: '0.4.1.3',
					label: 'Subitem 103',
				},
				{
					id: '0.4.1.4',
					label: 'Subitem 104',
				},
				{
					id: '0.4.1.5',
					label: 'Subitem 105',
				},
				{
					id: '0.4.1.6',
					label: 'Subitem 106',
				},
				{
					id: '0.4.1.7',
					label: 'Subitem 107',
				},
			],
		},
	];

	return (
		<div className="d-flex justify-content-end	">
			<div
				className="d-flex align-items-stretch p-relative"
				style={{
					width: '250px',
				}}
			>
				<div className="w-100" {...setupParent()}>
					{items.map((item, index) => {
						return (
							<Item
								key={item.id}
								id={item.id}
								label={item.label}
								actions={item.actions}
								openOnHover={item.openOnHover}
								isParent={item.isParent}
								anchored={item.anchored}
								selected={selectedOption.find((s) => s == item.id)}
								mainButtonProps={{
									onClick: () => {
										onClickHandler(item.id);
									},
									onKeyDown: (e) => {
										handleKeyDown(e, index, items.length);
									},
									'data-kb-key': index,
								}}
								subitems={
									item.subitems && (
										<SubList
											onSelect={(subitem, clickedItem) => {
												onClickHandler([item.id, ...subitem]);
												console.log(selectedOption, clickedItem);
											}}
											parentSelected={selectedOption.find((s) => s == item.id)}
											items={item.subitems}
											path={item.id}
											selectedPath={selectedOption}
										/>
									)
								}
							/>
						);
					})}
				</div>
			</div>
		</div>
	);
};
