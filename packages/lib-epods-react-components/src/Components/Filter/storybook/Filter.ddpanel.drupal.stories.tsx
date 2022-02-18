import React, { useState } from 'react';
import Fuse from 'fuse.js';
import Highlighter from 'react-highlight-words';

import { Button } from '../../Button';
import { Link } from '../../Link';
import { Badge } from '../../Badge';
import { Card, CardFooter, CardProps } from '../../Card';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Checkbox } from '../../Checkbox';
import { MIcon } from '../../Icon';
import { Input } from '../../Input';
import { Tag } from '../../Tag';
import cars from './testData.json';
import { Checkbox as CheckboxDoc, IPropTypes } from '../../Checkbox/storybook/CheckboxDoc';
import { FocusManager, ArrowDirection } from '../../../Lib/FocusManager';
import { TItem } from '../../Dropdown-button/types';
import { DropdownPanel } from '../../Dropdown-panel';
import { Primary } from '@storybook/addon-docs/blocks';
import { playgroundStyles, PlaceholderComponent } from '../../../Utilities/utils/Storybook/Customs';

export default {
	title: 'MasterComponents/Filters/DropdownPanelFilter',
	component: Card,
	parameters: {
		docs: {
			page: () => (
				<div className="docstable">
					<style>{playgroundStyles}</style>
					<Primary />
				</div>
			),
			source: {
				type: 'code',
				code: `export const Example = () => {
...`
			},
		},
	},
};


const CheckboxGroupHorizontal = (props, args: IPropTypes) => {
	const { checkedItems, checkItem } = props;

	const placement = () => {
		return args.labelPlacement === 'left'
			? { paddingRight: 'var(--epods--space-inset-l)' }
			: { paddingLeft: 'var(--epods--space-inset-l)' };
	};

	return (
		<>
			<div style={{ display: 'inline-block', width: '300px' }}>
				<div style={{ display: 'flex', padding: '8px' }} className="mb-s">
					<div className="h4">Pre-defined filters</div>
					<Badge className="ml-s" theme="grey">
						{checkedItems.reduce((acc: number, item: TItem) => (item.checked ? ++acc : acc), 0)}
					</Badge>
				</div>
				<FocusManager whitelistSelector="div">
					<div tabIndex={0}>
						<CheckboxDoc
							aria-label="Checkbox label"
							description={args.description || 'Optional text'}
							onChange={() => {
								checkItem(1);
								checkItem(2);
							}}
							isIndeterminate={checkedItems[0].checked || checkedItems[1].checked}
							checked={checkedItems[0].checked && checkedItems[1].checked}
						>
							Set A
						</CheckboxDoc>
						<div style={{ ...placement() }}>
							<FocusManager whitelistSelector="div" direction={ArrowDirection.UpDown}>
								<div tabIndex={0}>
									<CheckboxDoc
										aria-label="Checkbox label"
										description={args.description || 'Optional text'}
										checked={checkedItems[0].checked}
										onChange={() => {
											checkItem(1);
										}}
									>
										Item A1
									</CheckboxDoc>
								</div>
								<div tabIndex={0}>
									<CheckboxDoc
										aria-label="Checkbox label"
										description={args.description || 'Optional text'}
										checked={checkedItems[1].checked}
										onChange={() => {
											checkItem(2);
										}}
									>
										Item A2
									</CheckboxDoc>
								</div>
							</FocusManager>
						</div>
					</div>
					<div tabIndex={0}>
						<CheckboxDoc
							aria-label="Checkbox label"
							description={args.description || 'Optional text'}
							onChange={() => {
								checkItem(3);
								checkItem(4);
							}}
							isIndeterminate={checkedItems[2].checked || checkedItems[3].checked}
							checked={checkedItems[2].checked && checkedItems[3].checked}
						>
							Set B
						</CheckboxDoc>
						<div style={{ ...placement() }}>
							<FocusManager direction={ArrowDirection.UpDown}>
								<div tabIndex={0}>
									<CheckboxDoc
										aria-label="Checkbox label"
										description={args.description || 'Optional text'}
										checked={checkedItems[2].checked}
										onChange={() => {
											checkItem(3);
										}}
									>
										Item B1
									</CheckboxDoc>
								</div>
								<div tabIndex={0}>
									<CheckboxDoc
										aria-label="Checkbox label"
										description={args.description || 'Optional text'}
										checked={checkedItems[3].checked}
										onChange={() => {
											checkItem(4);
										}}
									>
										Item B2
									</CheckboxDoc>
								</div>
							</FocusManager>
						</div>
					</div>
				</FocusManager>
			</div>
		</>
	);
};

export const Example = () => {
	const initialState = [
		{ id: 1, label: 'Item A1', checked: false },
		{ id: 2, label: 'Item A2', checked: false },
		{ id: 3, label: 'Item B1', checked: false },
		{ id: 4, label: 'Item B2', checked: false },
	];
	const [items, setItems] = React.useState(initialState);
	const [expanded, setExpanded] = React.useState(false);

	const handleClick = (_e: any) => {
		setExpanded(!expanded);
	};

	const handleUpdate = (id: number) => {
		const item = items.find(item => item.id === id);
		item.checked = !item.checked;

		setItems([...items]);
	};

	return (
		<>
			<Button
				theme="tertiary"
				iconBefore="filter_funnel_outline"
				iconAfter="keyboard_arrow_down"
				onClick={(e: any) => handleClick(e)}
			>
				<Badge theme="green" className="ml-xs">
					{items.reduce((acc: number, item: TItem) => (item.checked ? ++acc : acc), 0)}
				</Badge>
			</Button>
			<div style={{ width: '400px', marginTop: '25px' }}>
				<DropdownPanel expanded={expanded}>
					{CheckboxGroupHorizontal(
						{
							checkedItems: items,
							checkItem: handleUpdate,
						},
						{},
					)}
				</DropdownPanel>
			</div>
			<div className="d-flex flex-column">
				<div>
					{items[0].checked && <Tag onActionClick={() => handleUpdate(1)}>Subset A1</Tag>}
					{items[1].checked && <Tag onActionClick={() => handleUpdate(2)}>Subset A2</Tag>}
					{items[0].checked && items[1].checked && (
						<Tag
							onActionClick={() => {
								handleUpdate(1);
								handleUpdate(2);
							}}
						>
							Set A
						</Tag>
					)}
				</div>
				<div>
					{items[2].checked && <Tag onActionClick={() => handleUpdate(3)}>Subset B1</Tag>}
					{items[3].checked && <Tag onActionClick={() => handleUpdate(4)}>Subset B2</Tag>}
					{items[2].checked && items[3].checked && (
						<Tag
							onActionClick={() => {
								handleUpdate(3);
								handleUpdate(4);
							}}
						>
							Set B
						</Tag>
					)}
				</div>
			</div>
		</>
	);
};
