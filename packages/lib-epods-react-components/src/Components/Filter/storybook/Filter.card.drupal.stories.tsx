import React, { ChangeEvent, useState } from 'react';

import { Primary } from '@storybook/addon-docs';
import { useStyletron } from '../../../Themes';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Badge } from '../../Badge';
import { Card, CardProps } from '../../Card';
import { Checkbox } from '../../Checkbox';
import { MIcon } from '../../Icon';
import { Tag } from '../../Tag';

export default {
	title: 'Filters/FilterOnCard',
	component: Card,
	/* argTypes: {
		icon: {
			table: {
				category: 'Theme and layout',
				type: {
					summary: 'ReactNode',
				},
			},
			description: 'Icon for the header',
			control: { type: 'object' },
		},
		header: {
			table: {
				category: 'Content',
				type: {
					summary: 'ReactNode',
				},
			},
			description: 'Header of the card',
			control: { type: 'object' },
		},
		headerEllipsis: {
			table: {
				category: 'Theme and layout',
				type: {
					summary: 'Boolean',
				},
			},
			description: 'Cuts the header text and adds "..." at the end',
			control: { type: 'boolean' },
		},
		hideHeader: {
			table: {
				category: 'Theme and layout',
				type: {
					summary: 'Boolean',
				},
			},
			description: 'Hides the header',
			control: { type: 'boolean' },
		},
		id: {
			table: {
				category: 'Root item properties',
				type: {
					summary: 'string',
				},
			},
			description: 'Sets the id attribute to the root or the main interactive element (if it exists)',
			control: { type: 'string' },
		},
		...getStorybookBaseTableConfig,
	}, */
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
					const [css] = useStyletron();
					const no = 6;
					const arr = new Array(no).fill(true, 0, no);
					const [valueCheckbox, setValueCheckbox] = useState(arr);
					const [valueNewCheckbox, setValueNewCheckbox] = useState(arr);
					const [isCheckboxHighlighted, setIsCheckboxHighlighted] = useState(false);
					const [isNewCheckboxHighlighted, setIsNewCheckboxHighlighted] = useState(false);
					return (
						<div>
							<div style={{ display: 'flex', padding: '8px' }}>
								<div className={\`h4 \` + css({ color: \`var(--epods--color-text-primary)\` })}>Pre-defined filters</div>
								<Badge className="ml-s" theme="grey">
									1 0 1
								</Badge>
							</div>
							<Tag onClick={() => setIsCheckboxHighlighted(true)} onActionClick={() => setIsCheckboxHighlighted(false)}>
								Checkbox
							</Tag>
							<Tag onClick={() => setIsNewCheckboxHighlighted(true)} onActionClick={() => setIsNewCheckboxHighlighted(false)}>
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
									</div>}
									icon={<MIcon className="mr-s" aria-hidden="true" icon="mode_edit" />}
								>
									<div style={{ display: 'flex', padding: '8px' }} className="mb-s">
										<div className="h4">Pre-defined filters</div>
										<Badge className="ml-s" theme="grey">
											{isCheckboxHighlighted ? (
												isNewCheckboxHighlighted ? (
													<span>{valueCheckbox.length + valueNewCheckbox.length}</span>
												) : (
													<span>{valueCheckbox.length}</span>
												)
											) : isNewCheckboxHighlighted ? (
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
													onChange={(e: ChangeEvent<HTMLInputElement>) => {
														const newArr = [
															...valueCheckbox.slice(0, index),
															e.target.checked,
															...valueCheckbox.slice(index + 1),
														];
														setValueCheckbox(newArr);
													}}
												>
													<div className={isCheckboxHighlighted && css({ fontFamily: \`var(--epods--font-base-bold)\` })}>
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
													onChange={(e: ChangeEvent<HTMLInputElement>) => {
														const newArr = [
															...valueNewCheckbox.slice(0, index),
															e.target.checked,
															...valueNewCheckbox.slice(index + 1),
														];
														setValueNewCheckbox(newArr);
													}}
												>
													<div className={isNewCheckboxHighlighted && css({ fontFamily: \`var(--epods--font-base-bold)\` })}>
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
	const [css] = useStyletron();
	const no = 6;
	const arr = new Array(no).fill(true, 0, no);
	const [valueCheckbox, setValueCheckbox] = useState(arr);
	const [valueNewCheckbox, setValueNewCheckbox] = useState(arr);
	const [isCheckboxHighlighted, setIsCheckboxHighlighted] = useState(false);
	const [isNewCheckboxHighlighted, setIsNewCheckboxHighlighted] = useState(false);
	return (
		<div>
			<div style={{ display: 'flex', padding: '8px' }}>
				<div className={`h4 ` + css({ color: `var(--epods--color-text-primary)` })}>Pre-defined filters</div>
				<Badge className="ml-s" theme="grey">
					1 0 1
				</Badge>
			</div>
			<Tag onClick={() => setIsCheckboxHighlighted(true)} onActionClick={() => setIsCheckboxHighlighted(false)}>
				Checkbox
			</Tag>
			<Tag onClick={() => setIsNewCheckboxHighlighted(true)} onActionClick={() => setIsNewCheckboxHighlighted(false)}>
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
					{...args}
					expanded
					header={<div style={{ display: 'flex' }}>
						<div>Card title</div>
					</div>}
					icon={<MIcon className="mr-s" aria-hidden="true" icon="mode_edit" />}
				>
					<div style={{ display: 'flex', padding: '8px' }} className="mb-s">
						<div className="h4">Pre-defined filters</div>
						<Badge className="ml-s" theme="grey">
							{isCheckboxHighlighted ? (
								isNewCheckboxHighlighted ? (
									<span>{valueCheckbox.length + valueNewCheckbox.length}</span>
								) : (
									<span>{valueCheckbox.length}</span>
								)
							) : isNewCheckboxHighlighted ? (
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
									onChange={(e: ChangeEvent<HTMLInputElement>) => {
										const newArr = [
											...valueCheckbox.slice(0, index),
											e.target.checked,
											...valueCheckbox.slice(index + 1),
										];
										setValueCheckbox(newArr);
									}}
								>
									<div className={css({ ...isCheckboxHighlighted && ({ fontFamily: `var(--epods--font-base-bold)` }) })}>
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
									onChange={(e: ChangeEvent<HTMLInputElement>) => {
										const newArr = [
											...valueNewCheckbox.slice(0, index),
											e.target.checked,
											...valueNewCheckbox.slice(index + 1),
										];
										setValueNewCheckbox(newArr);
									}}
								>
									<div className={css({ ...isNewCheckboxHighlighted && ({ fontFamily: `var(--epods--font-base-bold)` }) })}>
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

