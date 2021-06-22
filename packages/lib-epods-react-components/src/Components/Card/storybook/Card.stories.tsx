import React, { useState } from 'react';
import { DocCard as Card, IPropTypes } from './CardDoc';

// import '@epo/css-framework/lib/index.min.css';
import { Button } from '../../Button';
import { Link } from '../../Link';
import { Badge } from '../../Badge';
import { Card as _Card } from '../';
import { CardFooter } from '../view';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Checkbox } from '../../Checkbox';
import { MIcon } from '../../Icon';
import { useStyletron } from '../../../Themes';
import { Textarea } from '../../Textarea';

export default {
	title: 'Information/Card',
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
				height: '30rem',
				width: '60rem',
				margin: '0 auto',
				padding: '1.6rem',
				border: '0.1rem solid #f2f2f2',
			}}
		>
			<Card header={header} {...args} icon="home" headerEllipsis>
				{arr.map((_, index) => (
					<div className="mb-xs" key={index}>
						<Link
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
		<div>Card title</div>
		<Badge className="ml-s" theme="grey">
			1
		</Badge>
	</div>
);

export const CardWithThumbnailAndCallToAction = ({ ...args }: IPropTypes) => {
	return (
		<div
			style={{
				height: '30rem',
				width: '60rem',
				margin: '0 auto',
				padding: '1.6rem',
				border: '0.1rem solid #f2f2f2',
			}}
		>
			<Card header={CustomCardTitle}>
				<div style={{ display: 'flex', justifyContent: 'space-between' }}>
					<p>
						Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
						labore et dolore elitmagna aliqua ut labore et dolor eiusmod.
					</p>
					<div style={{ width: '25rem' }}>
						<img className="ml-s" src="https://picsum.photos/130" />
					</div>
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

export const ScrollAndCustomIcon = ({ ...args }: IPropTypes) => {
	const no = 12;
	const arr = new Array(no).fill(true, 0, no);
	const [value, setValue] = useState(arr);
	return (
		<div
			style={{
				height: '30rem',
				width: '60rem',
				margin: '0 auto',
				padding: '1.6rem',
				border: '0.1rem solid #f2f2f2',
			}}
		>
			<Card
				expanded
				header={CustomCardTitle}
				icon={
					<div
						style={{
							width: '2.4rem',
							height: '2.4rem',
							background: '#999',
							border: '0.1rem solid #222',
							borderRadius: '50%',
							marginRight: '1.6rem',
						}}
					></div>
				}
			>
				{arr.map((_, index) => (
					<p key={index}>
						<Checkbox
							{...args}
							aria-label="Checkbox label"
							data-attr="custom attr"
							className="test-class mb-xs"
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
					</p>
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
				height: '30rem',
				width: '60rem',
				margin: '0 auto',
				padding: '1.6rem',
				border: '0.1rem solid #f2f2f2',
			}}
		>
			<Card header={header} expanded>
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

const CustomHeader = (
	<div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
		<MIcon icon="school" color="var(--epods--color-bluegrey-400)" size={48} />
		<div style={{ paddingLeft: 32, paddingRight: 8 }}>
			<h2 style={{ fontWeight: 600, fontSize: '2.4rem', lineHeight: '3rem' }}>Training & Development</h2>
			<p style={{ margin: 0, fontWeight: 600, fontSize: '1.4rem', lineHeight: '1.8rem' }}>
				Upskill yourself with our e-learnings
			</p>
		</div>
		<Badge className="ml-l" theme="red">
			1
		</Badge>
	</div>
);

export const CustomBackground = ({ ...args }: IPropTypes) => {
	const no = 3;
	const arr = new Array(no - 1).fill(true, 0, no - 1);

	return (
		<div
			style={{
				height: '30rem',
				width: '60rem',
				margin: '0 auto',
				padding: '1.6rem',
				border: '0.1rem solid #f2f2f2',
			}}
		>
			<Card header={CustomHeader} expanded headerBackground="var(--epods--color-bluegrey-50)">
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

export const NoSeparator = ({ header = 'Card title', ...args }: IPropTypes) => {
	const no = 3;
	const arr = new Array(no - 1).fill(true, 0, no - 1);

	return (
		<div
			style={{
				height: '30rem',
				width: '60rem',
				margin: '0 auto',
				padding: '1.6rem',
				border: '0.1rem solid #f2f2f2',
			}}
		>
			<Card header={header} expanded hideSeparator>
				{arr.map((_, index) => (
					<div className="mb-xs" key={index}>
						<Link
							style={{
								lineHeight: 'var(--epods--line-height-link)',
								fontSize: 'var(--epods--font-size-link)',
								fontWeight: 400,
								marginBottom: 'var(--epods--space-inset-s)',
							}}
						>
							This is a body link
						</Link>
					</div>
				))}
			</Card>
		</div>
	);
};

export const RefOverrides = () => {
	const myRef = React.createRef();
	const [value, setValue] = React.useState('');
	const [css, theme] = useStyletron();

	const f = function(k: any, v: any) {
		return k && v && typeof v !== 'number' ? '' + v : v;
	};

	return (
		<div>
			<div
				style={{
					height: '30rem',
					width: '60rem',
					padding: '1.6rem',
				}}
			>
				<_Card
					expanded
					header={'Header'}
					ref={myRef}
					overrides={{
						Root: {
							style: {
								borderWidth: 0,
							},
						},
					}}
				>
					<div style={{ display: 'flex', justifyContent: 'space-between' }}>
						<p>
							Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
							labore et dolore elitmagna aliqua ut labore et dolor eiusmod.
						</p>
						<div style={{ width: '25rem' }}>
							<img className="ml-s" src="https://picsum.photos/130" />
						</div>
					</div>
				</_Card>
			</div>
			<div className="m-xl p-l border rounded">
				<Button
					className="mb-l"
					onClick={() => {
						setValue(
							'Check console log \n -------------------------\n\n (ref attached through overrides) \n ------------------------------------------\n\n' +
								JSON.stringify(myRef, f, 4),
						);
						console.log('myRef :: ', myRef);
					}}
				>
					Press to get the REF
				</Button>
				<h4>Ref result</h4>
				<Textarea readOnly value={value} className={`mb-l ${css({ minHeight: '20rem' })}`}></Textarea>
				<h4>Override</h4>
				<Textarea
					readOnly
					className={css({ minHeight: '30rem' })}
					value={JSON.stringify(
						{
							Body: {
								style: {
									borderWidth: 0,
								},
							},
						},
						null,
						4,
					)}
				></Textarea>
			</div>
		</div>
	);
};
