import React, { useState } from 'react';
import Fuse from 'fuse.js';
import Highlighter from 'react-highlight-words';
import { Card, IPropTypes as CardIPropTypes } from '../../Card/storybook/CardDoc';

import { Button } from '../../Button';
import { Link } from '../../Link';
import { Badge } from '../../Badge';
import { CardFooter } from '../../Card';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Checkbox } from '../../Checkbox';
import { MIcon } from '../../Icon';
import { Input } from '../../Input';
import { Tag } from '../../Tag';
import cars from './testData.json';
import { Checkbox as CheckboxDoc, IPropTypes } from '../../Checkbox/storybook/CheckboxDoc';
import { FocusManager, ArrowDirection } from '../../../Lib/FocusManager';
import { DropdownButton } from '../../Dropdown-button';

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

export const FilterOnOverlayDialog = ({ ...args }: CardIPropTypes) => {
	const [checkedCars, setCheckedCars] = useState(cars);
	const [query, setQuery] = useState('');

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

	return (
		<div
			style={{
				width: '60rem',
				margin: '0 auto',
				padding: '1.6rem',
			}}
		>
			<Card>
				<Input
					placeholder="Search"
					aria-label="Search input"
					onChange={handleOnSearch}
					iconBefore="search"
					clearable
					value={query}
					className="mb-m"
				/>
				<div style={{ display: 'flex', padding: '0.8rem' }} className="mb-s">
					<div className="h4">Pre-defined filters</div>
					<Badge className="ml-s" theme="grey">
						{carResults.length}
					</Badge>
				</div>
				<div style={{ backgroundColor: 'var(--epods--color-brand-grey)', padding: '1.6rem' }}>
					{carResults.map((car, index) => {
						const concatCarString = `${car.brand} ${car.model} ${car.type} ${car.year}`;
						return (
							<div key={index}>
								<Checkbox
									{...args}
									aria-label="Checkbox label"
									data-attr="custom attr"
									className={`test-class mb-m`}
									id={`test-id-${index}`}
									name={`test-name-${index}`}
									checked={car.value}
									onChange={(e: any) => {
										const target = e.target as HTMLInputElement;
										const newArr = [
											...checkedCars.slice(0, index),
											target.checked,
											...checkedCars.slice(index + 1),
										];
										setCheckedCars(newArr);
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
			</Card>
		</div>
	);
};

const CustomCardTitle = (
	<div style={{ display: 'flex' }}>
		<div>Card title</div>
		<Badge className="ml-s" theme="grey">
			1
		</Badge>
	</div>
);

export const FiltersOnCard = ({ ...args }: CardIPropTypes) => {
	const no = 6;
	const arr = new Array(no).fill(true, 0, no);
	const [valueCheckbox, setValueCheckbox] = useState(arr);
	const [valueNewCheckbox, setValueNewCheckbox] = useState(arr);
	const [isPizzaHighlighted, setIsPizzaHighlighted] = useState(false);
	const [isBurgerHighlighted, setIsBurgerHighlighted] = useState(false);
	return (
		<div>
			<div style={{ display: 'flex', padding: '0.8rem' }}>
				<div className="h4">Pre-defined filters</div>
				<Badge className="ml-s" theme="grey">
					1 0 1
				</Badge>
			</div>
			<Tag onClick={() => setIsPizzaHighlighted(true)} onActionClick={() => setIsPizzaHighlighted(false)}>
				Highlight checkbox
			</Tag>
			<Tag onClick={() => setIsBurgerHighlighted(true)} onActionClick={() => setIsBurgerHighlighted(false)}>
				Highlight new checkbox
			</Tag>
			<div
				style={{
					width: '60rem',
					margin: '0 auto',
					padding: '1.6rem',
					border: '0.1rem solid #f2f2f2',
				}}
			>
				<Card
					expanded
					header={CustomCardTitle}
					icon={<MIcon className="mr-s" aria-hidden="true" icon="edit"></MIcon>}
				>
					<div style={{ display: 'flex', padding: '0.8rem' }} className="mb-s">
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
									{...args}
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
									{...args}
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

const CheckboxGroupHorizontal = (args: IPropTypes) => {
	const [checkA1, setCheckA1] = useState(false);
	const [checkA2, setCheckA2] = useState(false);
	const [checkB1, setCheckB1] = useState(false);
	const [checkB2, setCheckB2] = useState(false);

	const placement = () => {
		return args.labelPlacement == 'left'
			? { paddingRight: 'var(--epods--space-inset-l)' }
			: { paddingLeft: 'var(--epods--space-inset-l)' };
	};
	return (
		<>
			<div style={{ display: 'inline-block', width: '30rem' }}>
				<FocusManager whitelistSelector="div">
					<div tabIndex={0}>
						<CheckboxDoc
							aria-label="Checkbox label"
							description={args.description || 'Optional text'}
							onChange={(e: any) => {
								const target = e.target as HTMLInputElement;
								setCheckA1(target.checked);
								setCheckA2(target.checked);
							}}
							isIndeterminate={checkA1 || checkA2}
							checked={checkA1 && checkA2}
						>
							Set A
						</CheckboxDoc>
						<div style={{ ...placement() }}>
							<FocusManager whitelistSelector="div" direction={ArrowDirection.UpDown}>
								<div tabIndex={0}>
									<CheckboxDoc
										aria-label="Checkbox label"
										description={args.description || 'Optional text'}
										checked={checkA1}
										onChange={(e: any) => {
											const target = e.target as HTMLInputElement;
											setCheckA1(target.checked);
										}}
									>
										Subset A1
									</CheckboxDoc>
								</div>
								<div tabIndex={0}>
									<CheckboxDoc
										aria-label="Checkbox label"
										description={args.description || 'Optional text'}
										checked={checkA2}
										onChange={(e: any) => {
											const target = e.target as HTMLInputElement;
											setCheckA2(target.checked);
										}}
									>
										Subset A2
									</CheckboxDoc>
								</div>
							</FocusManager>
						</div>
					</div>
					<div tabIndex={0}>
						<CheckboxDoc
							aria-label="Checkbox label"
							description={args.description || 'Optional text'}
							onChange={(e: any) => {
								const target = e.target as HTMLInputElement;
								setCheckB1(target.checked);
								setCheckB2(target.checked);
							}}
							isIndeterminate={checkB1 || checkB2}
							checked={checkB1 && checkB2}
						>
							Set B
						</CheckboxDoc>
						<div style={{ ...placement() }}>
							<FocusManager direction={ArrowDirection.UpDown}>
								<div tabIndex={0}>
									<CheckboxDoc
										aria-label="Checkbox label"
										description={args.description || 'Optional text'}
										checked={checkB1}
										onChange={(e: any) => {
											const target = e.target as HTMLInputElement;
											setCheckB1(target.checked);
										}}
									>
										Subset B1
									</CheckboxDoc>
								</div>
								<div tabIndex={0}>
									<CheckboxDoc
										aria-label="Checkbox label"
										description={args.description || 'Optional text'}
										checked={checkB2}
										onChange={(e: any) => {
											const target = e.target as HTMLInputElement;
											setCheckB2(target.checked);
										}}
									>
										Subset B2
									</CheckboxDoc>
								</div>
							</FocusManager>
						</div>
					</div>
				</FocusManager>
			</div>
			<div className="d-flex flex-column">
				<div>
					{checkA1 && <Tag onActionClick={() => setCheckA1(false)}>Subset A1</Tag>}
					{checkA2 && <Tag onActionClick={() => setCheckA2(false)}>Subset A2</Tag>}
					{checkA1 && checkA2 && (
						<Tag
							onActionClick={() => {
								setCheckA1(false);
								setCheckA2(false);
							}}
						>
							Set A
						</Tag>
					)}
				</div>
				<div>
					{checkB1 && <Tag onActionClick={() => setCheckB1(false)}>Subset B1</Tag>}
					{checkB2 && <Tag onActionClick={() => setCheckB2(false)}>Subset B2</Tag>}
					{checkB1 && checkB2 && (
						<Tag
							onActionClick={() => {
								setCheckB1(false);
								setCheckB2(false);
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

export const FilterOnDropdownButton = () => {
	return (
		<DropdownButton
			icon="create"
			styleListContainer={{
				width: '300px',
			}}
			onItemSelect={(item: any) => console.log('selected item', item)}
			nestedComponent={CheckboxGroupHorizontal({})}
		/>
	);
};
