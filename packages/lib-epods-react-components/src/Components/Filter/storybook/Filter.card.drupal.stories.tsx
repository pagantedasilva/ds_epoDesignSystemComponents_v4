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
	title: 'MasterComponents/Filters/FilterOnCard',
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
				code: `export const Example = ({ ...args }: CardProps) => {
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
									className={\`test-class mb-xs\`}
									id={\`test-id-\${index}\`}
									name={\`test-name-\${index}\`}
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
									<div className={\`\${isPizzaHighlighted && 'font-weight-bolder'}\`}>
										Checkbox {index + 1}
									</div>
								</Checkbox>
							</div>
							<div key={index}>
								<Checkbox
									aria-label="Checkbox label"
									data-attr="custom attr"
									className={\`test-class mb-xs\`}
									id={\`test-id-\${index}\`}
									name={\`test-name-\${index}\`}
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
									<div className={\`\${isBurgerHighlighted && 'font-weight-bolder'}\`}>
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
};`
			},
		},
	},
};



export const Example = ({ ...args }: CardProps) => {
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

