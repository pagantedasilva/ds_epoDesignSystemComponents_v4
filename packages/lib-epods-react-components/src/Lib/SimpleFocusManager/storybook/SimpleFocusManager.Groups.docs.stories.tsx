import React, { useState } from 'react';
import { Input } from '../../../Components/Input/index';

import { ArgsTable, PRIMARY_STORY, Primary } from '@storybook/addon-docs';
import { useStyletron } from '../../../Themes/index';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';

import { DropdownButton } from '../../../Components/Dropdown-button';
import { MIcon } from '../../../Components/Icon';
import { useSimpleFocusManager } from '../index';
import { Item } from '../../../Components/ItemList/components/Item';
import { SubList } from '../../../Components/ItemList/components/SubItems';
import { useSelectHandler } from '../../../Components/ItemList/components/Utils';

export default {
	title: 'Navigation/ItemList/Groups',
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

export const Groups = () => {
	const [ddWidth, setDdWidth] = useState('');
	const { handleKeyDown, setupParent } = useSimpleFocusManager({ xaxisarrows: false });
	const { selectedOption, setSelectedOption, onClickHandler } = useSelectHandler();
	const dropdownRef = React.useRef<any>();

	const [css] = useStyletron();

	React.useEffect(() => {
		setDdWidth(dropdownRef?.current?.clientWidth + 'px');
	}, [dropdownRef]);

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
			label: 'Submenus',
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
								},
								{
									icon: 'home',
									onClick: (e) => {
										alert('action 2.2b');
									},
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
			label: 'Others',
			addSeparator: true,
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
			icon: 'home',
			iconSize: '28px',
			addSeparator: true,
		},
	];

	return (
		<div className={css({ width: '300px' })}>
			<div ref={dropdownRef}>
				<DropdownButton
					className="w-100"
					buttonClassName="w-100 justify-content-between"
					icon={false}
					theme="input"
					nestedComponent={
						<div className="p-s" {...setupParent()} style={{ width: ddWidth }}>
							{items.map((item, index) => {
								return (
									<Item
										key={item.id}
										id={item.id}
										label={item.label}
										actions={item.actions}
										disabled={item.disabled}
										icon={item.icon}
										iconSize={item.iconSize}
										isParent={item.isParent}
										addSeparator={item.addSeparator}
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
					}
				>
					<div className="d-flex align-items-center justify-content-between w-100">
						<div className="d-flex align-items-center">
							<MIcon icon="filter_funnel" size="small" />
							<span className="mx-s">{selectedOption[selectedOption.length - 1]}</span>
						</div>
					</div>
				</DropdownButton>
			</div>
		</div>
	);
};
