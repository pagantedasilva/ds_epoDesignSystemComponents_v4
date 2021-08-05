import React, { useState } from 'react';
import Fuse from 'fuse.js';
import Highlighter from 'react-highlight-words';
import { DocCard as Card, IPropTypes as CardIPropTypes } from '../../Card/storybook/CardDoc';

import '@epo/css-framework/lib/index.min.css';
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
				<div style={{ display: 'flex', padding: '8px' }} className="mb-s">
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
												autoEscape={true}
												textToHighlight={concatCarString}
											/>
										</div>
									</Checkbox>
								</div>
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
			<div style={{ display: 'flex', padding: '8px' }}>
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
