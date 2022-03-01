import React, { useState } from 'react';
import Fuse from 'fuse.js';
import Highlighter from 'react-highlight-words';

import { Button } from '../../Button';
import { Link } from '../../Link';
import { Badge } from '../../Badge';
import { Checkbox } from '../../Checkbox';
import { Input } from '../../Input';
import { Dialog } from '../../Dialog/storybook/DialogDoc';
import { DialogFooter } from '../../Dialog';
import { useStyletron } from '../../../Themes';
import items from './testData.json';
import { Primary } from '@storybook/addon-docs/blocks';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';

export default {
	title: 'MasterComponents/Filters/FilterOnOverlayDialog',
	component: Dialog,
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
				code: `const DialogLogicBody = ({ updateItemsCount }) => {
					const [checkedItems, setCheckedItems] = useState(items);
					const [query, setQuery] = useState('');
					const [css] = useStyletron();
				
					const options = {
						includeScore: true,
						keys: ['brand', 'type', 'year'],
					};
				
					const fuse = new Fuse(items, options);
				
					const results = fuse.search(query);
					const itemResults = query ? results.map(result => result.item) : items;
				
					function handleOnSearch({ currentTarget = {} }: any) {
						const { value } = currentTarget;
						setQuery(value);
					}
				
					const handleUpdate = (id: number) => {
						const item = checkedItems.find(item => item.id === id);
						item.checked = !item.checked;
				
						setCheckedItems([...checkedItems]);
				
						const checked = checkedItems.map(({ checked }) => checked);
						const numberOfChecked = checked.filter(Boolean).length;
						updateItemsCount(numberOfChecked);
					};
				
					return (
						<>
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
									{itemResults.length}
								</Badge>
							</div>
							<div style={{ backgroundColor: 'var(--epods--color-brand-grey)', padding: '16px' }}>
								{itemResults.map((item, index) => {
									const concatItemString = \`\${item.brand} \${item.type} \${item.year}\`;
									return (
										<div key={index}>
											<Checkbox
												aria-label="Checkbox label"
												data-attr="custom attr"
												className={\`test-class mb-m\`}
												id={\`test-id-\${index}\`}
												name={\`test-name-\${index}\`}
												checked={item.checked}
												onChange={() => {
													handleUpdate(item.id);
												}}
											>
												<div>
													<Highlighter
													highlightClassName={css({ color: \`var(--epods--color-text-primary)\`, fontFamily: \`var(--epods--font-base-bold)\`, background: 'transparent' })}
														searchWords={[query]}
														autoEscape
														textToHighlight={concatItemString}
													/>
												</div>
											</Checkbox>
										</div>
									);
								})}
							</div>
						</>
					);
				};
				
				export const Example = () => {
					const [isOpen, setIsOpen] = useState(false);
				
					const handleUpdateItems = (count: number) => {
						console.log('items count: ', count);
					};
				
					return (
						<div className="p-m" style={{ height: '250px' }}>
							<Button
								theme="tertiary"
								iconBefore="filter_funnel_outline"
								iconAfter="keyboard_arrow_down"
								onClick={() => setIsOpen(true)}
							>
								<Badge theme="green" className="ml-xs">
									OPEN
								</Badge>
							</Button>
							<Dialog header={<div>Filter</div>} isOpen={isOpen} onClose={() => setIsOpen(false)}>
								<DialogLogicBody updateItemsCount={data => {
									handleUpdateItems(data);
								}} />
								<DialogFooter className="border-top py-m justify-content-between">
									<Link onClick={() => console.log('Clear')}>Clear all</Link>
									<div>
										<Button theme="secondary" className="mr-s">
											Cancel
										</Button>
										<Button theme="primary">Apply</Button>
									</div>
								</DialogFooter>
							</Dialog>
						</div>
					);
				};`
			},
		},
	},
};

const DialogLogicBody = ({ updateItemsCount }) => {
	const [checkedItems, setCheckedItems] = useState(items);
	const [query, setQuery] = useState('');
	const [css] = useStyletron();

	const options = {
		includeScore: true,
		keys: ['brand', 'type', 'year'],
	};

	const fuse = new Fuse(items, options);

	const results = fuse.search(query);
	const itemResults = query ? results.map(result => result.item) : items;

	function handleOnSearch({ currentTarget = {} }: any) {
		const { value } = currentTarget;
		setQuery(value);
	}

	const handleUpdate = (id: number) => {
		const item = checkedItems.find(item => item.id === id);
		item.checked = !item.checked;

		setCheckedItems([...checkedItems]);

		const checked = checkedItems.map(({ checked }) => checked);
		const numberOfChecked = checked.filter(Boolean).length;
		updateItemsCount(numberOfChecked);
	};

	return (
		<>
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
					{itemResults.length}
				</Badge>
			</div>
			<div style={{ backgroundColor: 'var(--epods--color-brand-grey)', padding: '16px' }}>
				{itemResults.map((item, index) => {
					const concatItemString = `${item.brand} ${item.type} ${item.year}`;
					return (
						<div key={index}>
							<Checkbox
								aria-label="Checkbox label"
								data-attr="custom attr"
								className={`test-class mb-m`}
								id={`test-id-${index}`}
								name={`test-name-${index}`}
								checked={item.checked}
								onChange={() => {
									handleUpdate(item.id);
								}}
							>
								<div>
									<Highlighter
										highlightClassName={css({ color: `var(--epods--color-text-primary)`, fontFamily: `var(--epods--font-base-bold)`, background: 'transparent' })}
										searchWords={[query]}
										autoEscape
										textToHighlight={concatItemString}
									/>
								</div>
							</Checkbox>
						</div>
					);
				})}
			</div>
		</>
	);
};

export const Example = () => {
	const [isOpen, setIsOpen] = useState(false);

	const handleUpdateItems = (count: number) => {
		console.log('items count: ', count);
	};

	return (
		<div className="p-m" style={{ height: isOpen ? '800px' : '150px' }}>
			<Button
				theme="tertiary"
				iconBefore="filter_funnel_outline"
				iconAfter="keyboard_arrow_down"
				onClick={() => setIsOpen(true)}
			>
				<Badge theme="green" className="ml-xs">
					OPEN
				</Badge>
			</Button>
			<Dialog icon="filter_funnel_outline" header={"Filter"} isOpen={isOpen} onClose={() => setIsOpen(false)}>
				<DialogLogicBody updateItemsCount={data => {
					handleUpdateItems(data);
				}} />
				<DialogFooter className="border-top py-m justify-content-between">
					<Link onClick={() => console.log('Clear')}>Clear all</Link>
					<div>
						<Button theme="secondary" className="mr-s">
							Cancel
						</Button>
						<Button theme="primary">Apply</Button>
					</div>
				</DialogFooter>
			</Dialog>
		</div>
	);
};
