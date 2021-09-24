import React, { useState } from 'react';
import Fuse from 'fuse.js';
import Highlighter from 'react-highlight-words';
import { DocCard as Card, IPropTypes } from './CardDoc';

import '@epo/css-framework/lib/index.min.css';
import { Button } from '../../Button';
import { Link } from '../../Link';
import { Badge } from '../../Badge';
import { Card as _Card } from '../';
import { CardFooter } from '../view';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Checkbox } from '../../Checkbox';
import { Avatar } from '../../Avatar';
import { MIcon } from '../../Icon';
import { useStyletron } from '../../../Themes';
import { Textarea } from '../../Textarea';
import { Tag } from '../../Tag';
import { FormControl } from '../../Form-control';
import { Input } from '../../Input';
import cars from './testData.json';

export default {
	title: 'Information/Card',
	component: Card,
	argTypes: {
		icon: { table: { category: 'Theme and layout' } },
		header: { table: { category: 'Content' } },
		headerEllipsis: { table: { category: 'Theme and layout' } },
		hideHeader: { table: { category: 'Theme and layout' } },
		headerBackground: { table: { disable: true } },
		expanded: { table: { disable: true } },
		hideSeparator: { table: { disable: true } },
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

export const NoHeader = ({ header = 'Card title', ...args }: IPropTypes) => {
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
			<Card header={header} icon="home" headerEllipsis hideHeader {...args}>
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
						<img className="ml-s" src="https://picsum.photos/130" alt="an abstract background" />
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
				header={CustomCardTitle}
				icon={
					<Avatar name="Manuel Calvo" className="mr-s" ></Avatar>
				}
				expanded
			>
				{arr.map((_, index) => (
					<div key={index}>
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
					</div>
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
			<Card header={CustomHeader} headerBackground="var(--epods--color-bluegrey-50)">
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
			<Card header={header} hideSeparator>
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
							<img className="ml-s" src="https://picsum.photos/130" alt="an abstract background" />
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
				<FormControl label="Ref result">
					<Textarea
						id="ref"
						readOnly
						value={value}
						className={`mb-l ${css({ minHeight: '20rem' })}`}
					></Textarea>
				</FormControl>

				<FormControl label="Override">
					<Textarea
						id="override"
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
				</FormControl>
			</div>
		</div>
	);
};

export const CardWithPredefinedFilter = ({ ...args }: IPropTypes) => {
	const no = 6;
	const arr = new Array(no).fill(true, 0, no);
	const [valuePizza, setValuePizza] = useState(arr);
	const [valueBurger, setValueBurger] = useState(arr);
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
				Highlight pizza
			</Tag>
			<Tag onClick={() => setIsBurgerHighlighted(true)} onActionClick={() => setIsBurgerHighlighted(false)}>
				Highlight burger
			</Tag>
			<div
				style={{
					height: '30rem',
					width: '60rem',
					margin: '0 auto',
					padding: '1.6rem',
					border: '0.1rem solid #f2f2f2',
				}}
			>
				<Card header={CustomCardTitle} icon={<MIcon className="mr-s" aria-hidden="true" icon="edit"></MIcon>} expanded>
					<div style={{ display: 'flex', padding: '8px' }} className="mb-s">
						<div className="h4">Pre-defined filters</div>
						<Badge className="ml-s" theme="grey">
							{isPizzaHighlighted ? (
								isBurgerHighlighted ? (
									<span>{valuePizza.length + valueBurger.length}</span>
								) : (
									<span>{valuePizza.length}</span>
								)
							) : isBurgerHighlighted ? (
								<span>{valueBurger.length}</span>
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
									id={`burguer-test-id-${index}`}
									name={`test-name-${index}`}
									checked={valuePizza[index]}
									onChange={(e: any) => {
										const newArr = [
											...valuePizza.slice(0, index),
											e.target.checked,
											...valuePizza.slice(index + 1),
										];
										setValuePizza(newArr);
									}}
								>
									<div className={`${isPizzaHighlighted && 'font-weight-bolder'}`}>
										Pizza {index + 1}
									</div>
								</Checkbox>
							</div>
							<div key={index}>
								<Checkbox
									{...args}
									aria-label="Checkbox label"
									data-attr="custom attr"
									className={`test-class mb-xs`}
									id={`pizza-test-id-${index}`}
									name={`test-name-${index}`}
									checked={valueBurger[index]}
									onChange={(e: any) => {
										const newArr = [
											...valueBurger.slice(0, index),
											e.target.checked,
											...valueBurger.slice(index + 1),
										];
										setValueBurger(newArr);
									}}
								>
									<div className={`${isBurgerHighlighted && 'font-weight-bolder'}`}>
										Burger {index + 1}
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

export const CardWithFilter = ({ ...args }: IPropTypes) => {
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

	console.log('results ', results);
	return (
		<div>
			<div style={{ display: 'flex', padding: '8px' }}>
				<div className="h4">Use the</div>
				<Badge className="ml-s mr-s" theme="grey">
					Search
				</Badge>
				<div className="h4">to filter data</div>
			</div>
			<div
				style={{
					height: '60rem',
					width: '60rem',
					margin: '0 auto',
					padding: '1.6rem',
					border: '0.1rem solid #f2f2f2',
				}}
			>
				<Card
					expanded
					header={
						<div style={{ display: 'flex' }}>
							<div>Car guide</div>
							<Badge className="ml-s" theme="grey">
								1 0 1
							</Badge>
						</div>
					}
					icon={<MIcon className="mr-s" aria-hidden="true" icon="edit"></MIcon>}
				>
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
						{carResults.map((car, index) => (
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
											<span>{car.brand}, </span>
											<span>{car.model}, </span>
											<span>{car.type}, </span>
											<span>{car.year}</span>
										</div>
									</Checkbox>
								</div>
							</div>
						))}
					</div>
				</Card>
				<pre className="mt-xl">
					<div>Search results score</div>
					{results.map(res => {
						return <div>{Number(res.score)}</div>;
					})}
				</pre>
			</div>
		</div>
	);
};

export const CardWithHighlightFilter = ({ ...args }: IPropTypes) => {
	const [checkedCars, setCheckedCars] = useState(cars);
	const [query, setQuery] = useState('');

	function handleOnSearch({ currentTarget = {} }: any) {
		const { value } = currentTarget;
		setQuery(value);
	}

	return (
		<div>
			<div style={{ display: 'flex', padding: '8px' }}>
				<div className="h4">Use the</div>
				<Badge className="ml-s mr-s" theme="grey">
					Search
				</Badge>
				<div className="h4">to highlight the search data</div>
			</div>
			<div
				style={{
					height: '60rem',
					width: '60rem',
					margin: '0 auto',
					padding: '1.6rem',
					border: '0.1rem solid #f2f2f2',
				}}
			>
				<Card
					expanded
					header={
						<div style={{ display: 'flex' }}>
							<div>Car guide</div>
							<Badge className="ml-s" theme="grey">
								1 0 1
							</Badge>
						</div>
					}
					icon={<MIcon className="mr-s" aria-hidden="true" icon="edit"></MIcon>}
				>
					<Input
						placeholder="Search"
						aria-label="Search input"
						onChange={handleOnSearch}
						iconBefore="search"
						clearable
						value={query}
						className="mb-m"
					/>
					<div style={{ backgroundColor: 'var(--epods--color-brand-grey)', padding: '1.6rem' }}>
						{cars.map((car, index) => {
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
													highlightClassName="font-weight-bolder"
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
				</Card>
			</div>
		</div>
	);
};
