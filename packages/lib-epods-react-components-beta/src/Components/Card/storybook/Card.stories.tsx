import React, { useState } from 'react';
import { DocCard as Card, IPropTypes } from './CardDoc';

import '@epo/css-framework-alpha/lib/index.min.css';
import { Button } from '../../Button';
import { Link } from '../../Link';
import { Badge } from '../../Badge';
import { CardBody, CardFooter } from '../view';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Checkbox } from '../../Checkbox';
import { Overflow } from 'baseui/icon';

export default {
	title: 'Information/Card',
	component: Card,
	argTypes: {
		icon: { table: { category: 'Theme and layout' } },
		headerEllipsis: { table: { category: 'Theme and layout' } },
		expanded: { table: { category: 'Theme and layout' } },
		header: { table: { category: 'Content' } },
		children: { table: { category: 'Content' } },
		id: { table: { category: 'Root item properties' } },
		...getStorybookBaseTableConfig,
	},
	parameters: {
		docs: {
			source: {
				// type: 'code' // It shows all code of story not only the button definition
			},
			description: {
				component: '',
			},
		},
	},
};

export const SimpleCard = ({ header = 'Card title', ...args }: IPropTypes) => {
	const no = 6;
	const arr = new Array(no - 1).fill(true, 0, no - 1);

	return (
		<div
			style={{
				height: '300px',
				width: '600px',
				margin: '0 auto',
				padding: '16px',
				border: '1px solid #f2f2f2',
			}}
		>
			<Card header={header} {...args}>
				{arr.map((_, index) => (
					<div className="mb-xs">
						<Link
							key={index}
							style={{
								lineHeight: 'var(--epods--line-height-link)',
								fontSize: 'var(--epods--font-size-link)',
								fontWeight: 400,
								marginBottom: 'var(--epods--space-inset-s)',
							}}
						>
							This is a link
						</Link>
					</div>
				))}
			</Card>
		</div>
	);
};

const CustomCardTitle = (
	<div style={{ display: 'flex' }}>
		Card title
		<Badge className="ml-s" theme="grey">
			1
		</Badge>
	</div>
);

export const CardWithThumbnailAndCallToAction = ({ ...args }: IPropTypes) => {
	return (
		<div
			style={{
				height: '300px',
				width: '600px',
				margin: '0 auto',
				padding: '16px',
				border: '1px solid #f2f2f2',
			}}
		>
			<Card {...args} header={CustomCardTitle}>
				<div style={{ display: 'flex', justifyContent: 'space-between' }}>
					<p>
						Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
						labore et dolore elitmagna aliqua ut labore et dolor eiusmod.
					</p>
					<img width="250px" className="ml-s" src="https://picsum.photos/130" />
				</div>
				<CardFooter>
					<Button theme="secondary">
						<span
							style={{
								fontWeight: 600,
								fontFamily: 'var(--epods--font-secondary)',
								fontSize: 'var(--epods--font-size-link)',
							}}
						>
							Button
						</span>
					</Button>
				</CardFooter>
			</Card>
		</div>
	);
};

export const Scroll = ({ ...args }: IPropTypes) => {
	const no = 12;
	const arr = new Array(no).fill(true, 0, no);
	const [value, setValue] = useState(arr);
	return (
		<div
			style={{
				height: '300px',
				width: '600px',
				margin: '0 auto',
				padding: '16px',
				border: '1px solid #f2f2f2',
			}}
		>
			<Card {...args} expanded header={CustomCardTitle}>
				{arr.map((_, index) => (
					<Checkbox
						key={index}
						{...args}
						aria-label="Checkbox label"
						data-attr="custom attr"
						className="test-class"
						id={`test-id-${index}`}
						name={`test-name-${index}`}
						checked={value[index]}
						onChange={(e: any) => {
							const newArr = [...value.slice(0, index), e.target.checked, ...value.slice(index + 1)];
							setValue(newArr);
						}}
					>
						Checkbox
					</Checkbox>
				))}
			</Card>
		</div>
	);
};

export const Expanded = ({ header = 'Card title', ...args }: IPropTypes) => {
	const no = 3;
	const arr = new Array(no - 1).fill(true, 0, no - 1);

	return (
		<div
			style={{
				height: '300px',
				width: '600px',
				margin: '0 auto',
				padding: '16px',
				border: '1px solid #f2f2f2',
			}}
		>
			<Card header={header} expanded {...args}>
				{arr.map((_, index) => (
					<div className="mb-xs">
						<Link
							key={index}
							style={{
								lineHeight: 'var(--epods--line-height-link)',
								fontSize: 'var(--epods--font-size-link)',
								fontWeight: 400,
								marginBottom: 'var(--epods--space-inset-s)',
							}}
						>
							This is a link
						</Link>
					</div>
				))}
			</Card>
		</div>
	);
};
