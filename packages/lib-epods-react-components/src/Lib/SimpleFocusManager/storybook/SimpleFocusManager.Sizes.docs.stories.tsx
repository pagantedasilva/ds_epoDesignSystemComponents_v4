import React from 'react';
import { Input } from '../../../Components/Input/index';

import { ArgsTable, PRIMARY_STORY, Primary } from '@storybook/addon-docs';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';

import { useSimpleFocusManager } from '../index';
import { Item } from '../../../Components/ItemList/components/Item';
import { useSelectHandler } from '../../../Components/ItemList/components/Utils';

export default {
	title: 'Navigation/ItemList/Size Compact',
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

export const SizeCompact = () => {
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
				},
				{
					icon: 'home',
					onClick: (e) => {
						alert('action 0.2b');
					},
				},
			],
		},
		{
			id: '0.3',
			label: 'Item 003',
		},
		{
			id: '0.4',
			label: 'Item 004',
			disabled: true,
		},
		{
			id: '0.5',
			label: 'Item 005',
			icon: 'apps',
		},
		{
			id: '0.6',
			label: (
				<>
					<h5 className="m-0">Item 006</h5>
					<small>Detail info</small>
				</>
			),
			icon: 'home',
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
								icon={item.icon}
								size="compact"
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
							/>
						);
					})}
				</div>
			</div>
			<hr />
			<p>
				<b>Selected value: </b>
				<span>{selectedOption[0]}</span>
			</p>
		</>
	);
};
