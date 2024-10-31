import React from 'react';
import { Input } from '../../../Components/Input/index';
import { ArgsTable, PRIMARY_STORY, Primary } from '@storybook/addon-docs';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { DropdownButton } from '../../../Components/Dropdown-button';
import { useSimpleFocusManager } from '../index';
import { Item } from '../../../Components/ItemList/components/Item';
import { useSelectHandler } from '../../../Components/ItemList/components/Utils';

export default {
	title: 'Navigation/ItemList/Actions',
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

export const Actions = () => {
	const { handleKeyDown, setupParent, itemFlag, parentRef, inputRef } = useSimpleFocusManager({ xaxisarrows: false });
	const { selectedOption, setSelectedOption, onClickHandler } = useSelectHandler();

	const items = [
		{
			id: '0.0',
			label: 'Basic item',
		},
		{
			id: '0.1',
			label: 'Item with actions',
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
			id: '0.2',
			label: 'Custom actions',
			customActions: (
				<DropdownButton
					size="mini"
					theme="tertiary-phantom"
					buttonClassName="force-square-height-based"
					{...{
						focusInset: true,
					}}
					buttonOverrides={{ StartEnhancer: { style: { marginRight: '0' } } }}
					icon="more_vert"
					iconChevron={false}
					aria-label="edit"
					styleListContainer={{
						width: '150px',
					}}
					onItemSelect={(item: any) => console.log('selected item', item)}
					items={[
						{ label: 'Item one' },
						{ label: 'Item two' },
						{ label: 'Item three' },
						{ label: 'Item four' },
					]}
				/>
			),
		},
		{
			id: '0.3',
			label: 'Show actions on select',
			showActionsOnSelect: true,
			actions: [
				{
					icon: 'apps',
					onClick: (e) => {
						alert('action 0.7a');
					},
					'aria-label': 'Apps action',
				},
				{
					icon: 'home',
					onClick: (e) => {
						alert('action 0.7b');
					},
					'aria-label': 'Home action',
				},
			],
		},
		{
			id: '0.4',
			label: 'Show actions on focus',
			showActionsOnFocus: true,
			actions: [
				{
					icon: 'apps',
					onClick: (e) => {
						alert('action 0.7a');
					},
					'aria-label': 'Apps action',
				},
				{
					icon: 'home',
					onClick: (e) => {
						alert('action 0.7b');
					},
					'aria-label': 'Home action',
				},
			],
		},
		{
			id: '0.5',
			label: 'Show actions on hover',
			showActionsOnHover: true,
			actions: [
				{
					icon: 'apps',
					onClick: (e) => {
						alert('action 0.7a');
					},
					'aria-label': 'Apps action',
				},
				{
					icon: 'home',
					onClick: (e) => {
						alert('action 0.7b');
					},
					'aria-label': 'Home action',
				},
			],
		},
		{
			id: '0.6',
			label: 'Show actions on focus and/or on hover',
			showActionsOnFocus: true,
			showActionsOnHover: true,
			actions: [
				{
					icon: 'apps',
					onClick: (e) => {
						alert('action 0.7a');
					},
					'aria-label': 'Apps action',
				},
				{
					icon: 'home',
					onClick: (e) => {
						alert('action 0.7b');
					},
					'aria-label': 'Home action',
				},
			],
		},
		{
			id: '0.7',
			label: 'Show actions on focus and/or on hover and/or select',
			showActionsOnFocus: true,
			showActionsOnHover: true,
			showActionsOnSelect: true,
			actions: [
				{
					icon: 'apps',
					onClick: (e) => {
						alert('action 0.7a');
					},
					'aria-label': 'Apps action',
				},
				{
					icon: 'home',
					onClick: (e) => {
						alert('action 0.7b');
					},
					'aria-label': 'Home action',
				},
			],
		},
	];

	return (
		<>
			<div
				className="d-flex align-items-stretch p-relative"
				style={{
					width: '450px',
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
								customActions={item.customActions}
								showActionsOnSelect={item.showActionsOnSelect}
								showActionsOnFocus={item.showActionsOnFocus}
								showActionsOnHover={item.showActionsOnHover}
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
