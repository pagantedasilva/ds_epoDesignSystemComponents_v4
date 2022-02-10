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

export default {
	title: 'MasterComponents/Filter',
	component: Card,
	argTypes: {
		icon: { table: { category: 'Theme and layout' } },
		header: { table: { category: 'Content' } },
		headerEllipsis: { table: { category: 'Theme and layout' } },
		headerBackground: { table: { category: 'Theme and layout' } },
		expanded: { table: { category: 'Theme and layout' } },
		hideSeparator: { table: { category: 'Content' } },
		children: { table: { category: 'Content' } },
		id: { table: { category: 'Root item properties' } },
		...getStorybookBaseTableConfig,
	},
	parameters: {
		docs: {
			source: {},
			description: {
				component: '',
			},
		},
	},
};

export const FilterOnOverlayDialog = ({ ...args }: CardProps) => {
	const [checkedCars, setCheckedCars] = useState(cars);
	const [query, setQuery] = useState('');
	const [expanded, setExpanded] = useState(false);

	const handleClick = (_e: any) => {
		setExpanded(!expanded);
	};

	const options = {
		includeScore: true,
		keys: ['brand', 'model', 'type', 'year'],
	};

	const fuse = new Fuse(cars, options);

	const results = fuse.search(query);
	const carResults = query ? results.map(result => result.item) : cars;

	function handleOnSearch({ currentTarget = {} }: any) {
		const { value } = currentTarget;
		setQuery(value);
	}

	const handleUpdate = (id: number) => {
		const item = checkedCars.find(item => item.id === id);
		item.checked = !item.checked;

		setCheckedCars([...checkedCars]);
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
					{checkedCars.reduce((acc: number, item: TItem) => (item.checked ? ++acc : acc), 0)}
				</Badge>
			</Button>
			<div style={{ width: '400px', marginTop: '25px' }}>
				<DropdownPanel expanded={expanded}>
					<Input
						placeholder="Search"
						aria-label="Search input"
						onChange={handleOnSearch}
						iconBefore="search"
						clearable
						value={query}
						className="mb-m"
					/>
					<div style={{ display: 'flex', padding: '8px' }} className="mb-s">
						<div className="h4">Pre-defined filters</div>
						<Badge className="ml-s" theme="grey">
							{carResults.length}
						</Badge>
					</div>
					<div style={{ backgroundColor: 'var(--epods--color-brand-grey)', padding: '16px' }}>
						{carResults.map((car, index) => {
							const concatCarString = `${car.brand} ${car.model} ${car.type} ${car.year}`;
							return (
								<div key={index}>
									<Checkbox
										aria-label="Checkbox label"
										data-attr="custom attr"
										className={`test-class mb-m`}
										id={`test-id-${index}`}
										name={`test-name-${index}`}
										checked={car.checked}
										onChange={() => {
											handleUpdate(car.id);
										}}
									>
										<div>
											<Highlighter
												highlightClassName="font-weight-bolder bg-transparent pr-0"
												searchWords={[query]}
												autoEscape
												textToHighlight={concatCarString}
											/>
										</div>
									</Checkbox>
								</div>
							);
						})}
					</div>
					<CardFooter className="border-top py-m">
						<Link onClick={() => setQuery('')}>Clear all</Link>
						<div>
							<Button theme="secondary" className="mr-s">
								Cancel
							</Button>
							<Button theme="primary">Apply</Button>
						</div>
					</CardFooter>
				</DropdownPanel>
			</div>
		</>
	);
};

export const FiltersOnCard = ({ ...args }: CardProps) => {
	const no = 6;
	const arr = new Array(no).fill(true, 0, no);
	const [valueCheckbox, setValueCheckbox] = useState(arr);
	const [valueNewCheckbox, setValueNewCheckbox] = useState(arr);
	const [isPizzaHighlighted, setIsPizzaHighlighted] = useState(false);
	const [isBurgerHighlighted, setIsBurgerHighlighted] = useState(false);
	return (
		<div>
			<div style={{ display: 'flex', padding: '8px' }}>
				<div className="h4">Pre-defined filters</div>
				<Badge className="ml-s" theme="grey">
					1 0 1
				</Badge>
			</div>
			<Tag onClick={() => setIsPizzaHighlighted(true)} onActionClick={() => setIsPizzaHighlighted(false)}>
				Checkbox
			</Tag>
			<Tag onClick={() => setIsBurgerHighlighted(true)} onActionClick={() => setIsBurgerHighlighted(false)}>
				New checkbox
			</Tag>
			<div
				style={{
					width: '600px',
					margin: '0 auto',
					padding: '16px',
					border: '1px solid #f2f2f2',
				}}
			>
				<Card
					expanded
					header={<div style={{ display: 'flex' }}>
						<div>Card title</div>
						<Badge className="ml-s" theme="grey">
							{isPizzaHighlighted ? (
								isBurgerHighlighted ? (
									<span>{valueCheckbox.length + valueNewCheckbox.length}</span>
								) : (
									<span>{valueCheckbox.length}</span>
								)
							) : isBurgerHighlighted ? (
								<span>{valueNewCheckbox.length}</span>
							) : (
								'0'
							)}
						</Badge>
					</div>}
					icon={<MIcon className="mr-s" aria-hidden="true" icon="edit"></MIcon>}
				>
					<div style={{ display: 'flex', padding: '8px' }} className="mb-s">
						<div className="h4">Pre-defined filters</div>
						<Badge className="ml-s" theme="grey">
							{isPizzaHighlighted ? (
								isBurgerHighlighted ? (
									<span>{valueCheckbox.length + valueNewCheckbox.length}</span>
								) : (
									<span>{valueCheckbox.length}</span>
								)
							) : isBurgerHighlighted ? (
								<span>{valueNewCheckbox.length}</span>
							) : (
								'0'
							)}
						</Badge>
					</div>
					{arr.map((_, index) => (
						<div key={index}>
							<div key={index}>
								<Checkbox
									aria-label="Checkbox label"
									data-attr="custom attr"
									className={`test-class mb-xs`}
									id={`test-id-${index}`}
									name={`test-name-${index}`}
									checked={valueCheckbox[index]}
									onChange={(e: any) => {
										const newArr = [
											...valueCheckbox.slice(0, index),
											e.target.checked,
											...valueCheckbox.slice(index + 1),
										];
										setValueCheckbox(newArr);
									}}
								>
									<div className={`${isPizzaHighlighted && 'font-weight-bolder'}`}>
										Checkbox {index + 1}
									</div>
								</Checkbox>
							</div>
							<div key={index}>
								<Checkbox
									aria-label="Checkbox label"
									data-attr="custom attr"
									className={`test-class mb-xs`}
									id={`test-id-${index}`}
									name={`test-name-${index}`}
									checked={valueNewCheckbox[index]}
									onChange={(e: any) => {
										const newArr = [
											...valueNewCheckbox.slice(0, index),
											e.target.checked,
											...valueNewCheckbox.slice(index + 1),
										];
										setValueNewCheckbox(newArr);
									}}
								>
									<div className={`${isBurgerHighlighted && 'font-weight-bolder'}`}>
										New checkbox {index + 1}
									</div>
								</Checkbox>
							</div>
						</div>
					))}
				</Card>
			</div>
		</div>
	);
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

export const DropdownPanelFilter = () => {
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
