import React from 'react';
import { Input } from '../../../Components/Input/index';

import { ArgsTable, PRIMARY_STORY, Primary } from '@storybook/addon-docs';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';

import { SubList } from '../../../Components/ItemList/components/SubItems';
import { useSimpleFocusManager } from '../index';
import { Item } from '../../../Components/ItemList/components/Item';
import { useSelectHandler } from '../../../Components/ItemList/components/Utils';
import { examplesJson, infoDescription } from './config/DocsConfig';

export default {
	title: 'Navigation/ItemList/Playground',
	component: Item,
	argTypes: {},
	args: {
		story: 'prod',
	},
	parameters: {
		experimental: true,
		...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, {}, {}),
	},
};

export const Playground = () => {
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
			subitems: [
				{
					id: '0.3.1.1',
					label: 'Subitem 101',
				},
				{
					id: '0.3.1.2',
					label: 'Subitem 102',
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
			isParent: true,
			subitems: [
				{
					id: '0.4.1.1',
					label: 'Subitem 101',
				},
				{
					id: '0.4.1.2',
					label: 'Subitem 102',
					subitems: [
						{
							id: '0.4.2.1',
							label: 'Subitem 201',
						},
						{
							id: '0.4.2.2',
							label: 'Subitem 202',
						},
					],
				},
			],
		},
		{
			id: '0.5',
			label: 'Item 005',
			disabled: true,
		},
		{
			id: '0.6',
			label: 'Item 006',
			icon: 'apps',
		},
		{
			id: '0.7',
			label: (
				<>
					<h5 className="m-0">Item 007</h5>
					<small>Detail info</small>
				</>
			),
		},
	];

	return (
		<>
			<div
				className="d-flex align-items-stretch p-relative"
				style={{
					width: '250px',
				}}
			>
				<div className="p-s w-100" {...setupParent()}>
					{items.map((item, index) => {
						return (
							<Item
								key={item.id}
								id={item.id}
								label={item.label}
								actions={item.actions}
								disabled={item.disabled}
								isParent={item.isParent}
								icon={item.icon}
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
			<hr />
			<p>
				<b>Selected value: </b>
				<span>{selectedOption[selectedOption.length - 1]}</span>
			</p>
		</>
	);
};
