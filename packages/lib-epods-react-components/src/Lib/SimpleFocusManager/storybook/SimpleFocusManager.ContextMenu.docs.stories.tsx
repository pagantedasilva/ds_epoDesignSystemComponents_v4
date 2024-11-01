import React from 'react';
import { Input } from '../../../Components/Input/index';

import { ArgsTable, PRIMARY_STORY, Primary } from '@storybook/addon-docs';
import { useStyletron } from '../../../Themes/index';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';

import ReactFocusLock from 'react-focus-lock';
import { ContextMenu, ContextMenuItem, useContextMenu } from '../../../Components/Contextmenu';
import { SubList } from '../../../Components/ItemList/components/SubItems';
import { useSimpleFocusManager } from '../index';
import { Item } from '../../../Components/ItemList/components/Item';
import { useSelectHandler } from '../../../Components/ItemList/components/Utils';

export default {
	title: 'Navigation/ItemList/Contextual Menu',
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

export const ContextualMenu = () => {
	const { handleKeyDown, setupParent } = useSimpleFocusManager({ xaxisarrows: false });
	const { selectedOption, setSelectedOption, onClickHandler } = useSelectHandler();

	const { menuProps, onContextMenu, visibleOnPosition, closeContextMenu } = useContextMenu({ onShow, onHide });
	const props = { ...menuProps };

	function onShow() {
		console.log('Show');
	}
	function onHide() {
		console.log('Hide');
		contextualRef.current.focus();
	}

	const [css] = useStyletron();
	const contextualRef = React.useRef<any>();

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
		<div style={{ height: '200px' }}>
			<h4 tabIndex={0} onContextMenu={onContextMenu} ref={contextualRef}>
				Right-click to see the menu
			</h4>
			<ContextMenu {...props} closeOnClick={false} textDisplayMode="wrapped">
				<ContextMenuItem>
					<ReactFocusLock persistentFocus autoFocus>
						<div className="pt-xs" {...setupParent()}>
							{items.map((item, index) => {
								return (
									<Item
										key={item.id}
										id={item.id}
										label={item.label}
										actions={item.actions}
										disabled={item.disabled}
										icon={item.icon}
										isParent={item.isParent}
										selected={selectedOption.find((s) => s == item.id)}
										mainButtonProps={{
											onClick: (e) => {
												onClickHandler(item.id);
												closeContextMenu();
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
														closeContextMenu();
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
					</ReactFocusLock>
				</ContextMenuItem>
			</ContextMenu>
		</div>
	);
};
