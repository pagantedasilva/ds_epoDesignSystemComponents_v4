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
	title: 'MasterComponents/Filters/FilterOnOverlayDialog',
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

export const Example = ({ ...args }: CardProps) => {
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
