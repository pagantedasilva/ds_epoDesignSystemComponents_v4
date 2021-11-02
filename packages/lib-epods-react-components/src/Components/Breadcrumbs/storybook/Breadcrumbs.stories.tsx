/* eslint-disable no-script-url */
import React from 'react';

import { Breadcrumbs, IPropTypes } from './BreadcrumbsDoc';
import { Link } from '../../Link';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { useStyletron } from '../../../Themes';
import { IItems } from '..';
import { Button } from '../../Button';
import { Textarea } from '../../Textarea';
import { Breadcrumbs as _Breadcrumbs } from '../';
import { Tooltip } from '../../Tooltip';
import { FormControl } from '../../Form-control';
import { Breadcrumbs as DSBreadcrumbs } from '../';
import { MIcon } from '../../Icon';

export default {
	title: 'Navigation/Breadcrumbs',
	component: Breadcrumbs,
	argTypes: {
		collapse: { table: { category: 'Options' }, defaultValue: true },
		uncollapsedItems: { table: { category: 'Options' }, defaultValue: 2 },
		items: { table: { category: 'Content' } },
		children: { table: { category: 'Content' } },
		id: { table: { disable: true } },
		ref: { table: { disable: true } },
		displayHomeIcon: {
			control: { type: 'boolean' },
			table: { category: 'Non-properties' },
		},
		...getStorybookBaseTableConfig,
	},
	parameters: {
		actions: {
			//argTypesRegex: '^on.*',
			//handles: ['mouseover', 'click .btn'],
		},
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

export const Info = ({ ...args }: IPropTypes) => {
	return (
		<>
			<Breadcrumbs {...args}>
				<Link href="javascript:void(0)">Home</Link>
				<Link href="javascript:void(0)">Services</Link>
				<Link href="javascript:void(0)">Platforms</Link>
				<Link href="javascript:void(0)">Technologies</Link>
				<Link href="javascript:void(0)">Prices</Link>
				<span>Current</span>
			</Breadcrumbs>
		</>
	);
};

export const Icon = ({ children = 'Breadcrumbs', ...args }: IPropTypes) => {
	return (
		<>
			<Breadcrumbs {...args}>
				<Tooltip content="Homepage" placement="bottomLeft">
					<Link iconBefore="home" aria-label="Homepage" className="icon-small text-brand-light" />
				</Tooltip>
				<Link href="javascript:void(0)">Link 1</Link>
				<Link href="javascript:void(0)">Link 2</Link>
				<span>current</span>
			</Breadcrumbs>
		</>
	);
};
Icon.parameters = {
	a11y: {
		config: {
			rules: [
				{
					id: 'color-contrast',
					selector: 'ol li:first-child a',
				},
			],
		},
	},
};

const values: IItems[] = [
	{ home: true, href: 'javascript:void(0)' },
	{ label: 'Link 1', href: 'javascript:void(0)' },
	{ label: 'Link 2', href: 'javascript:void(0)' },
	{ label: 'Link 3', href: 'javascript:void(0)' },
	{ label: 'Link 4', href: 'javascript:void(0)' },
	{ label: 'Link 5', href: 'javascript:void(0)' },
	{ label: 'Link 6', href: 'javascript:void(0)' },
];

export const Collapse = ({ children = 'Breadcrumbs', collapse = true, ...args }: IPropTypes) => {
	return (
		<>
			<Breadcrumbs items={values} collapse={collapse} {...args} />
		</>
	);
};

export const CollapseChildrenItems = ({ children = 'Breadcrumbs', collapse = true, ...args }: IPropTypes) => {
	return (
		<>
			<Breadcrumbs collapse={collapse} {...args}>
				<Link href="javascript:void(0)" iconBefore="home" />
				<Link href="javascript:void(0)">Link 1</Link>
				<Link href="javascript:void(0)">Link 2</Link>
				<Link href="javascript:void(0)">Link 3</Link>
				<Link href="javascript:void(0)">Link 4</Link>
				<Link href="javascript:void(0)">Link 5</Link>
				<Link href="javascript:void(0)">Link 6</Link>
			</Breadcrumbs>
		</>
	);
};

export const CollapseChildrenItems = ({ children = 'Breadcrumbs', collapse = true, ...args }: IPropTypes) => {
	return (
		<>
			<Breadcrumbs collapse={collapse} {...args}>
				<Link href="javascript:void(0)" iconBefore="home" />
				<Link href="javascript:void(0)">Link 1</Link>
				<Link href="javascript:void(0)">Link 2</Link>
				<Link href="javascript:void(0)" iconBefore="search">
					Link 3
				</Link>
				<Link href="javascript:void(0)">Link 4</Link>
				<Link href="javascript:void(0)">Link 5</Link>
				<Link href="javascript:void(0)">Link 6</Link>
			</Breadcrumbs>
		</>
	);
};

export const JsonItems = ({ children = 'Breadcrumbs', ...args }: IPropTypes) => {
	return (
		<>
			<Breadcrumbs items={values} />
		</>
	);
};

const valuesWithoutHomeIcon: IItems[] = [
	{ label: 'Link 1', href: 'javascript:void(0)' },
	{ label: 'Link 2', href: 'javascript:void(0)' },
	{ label: 'Link 3', href: 'javascript:void(0)' },
	{ label: 'Link 4', href: 'javascript:void(0)' },
	{ label: 'Link 5', href: 'javascript:void(0)' },
	{ label: 'Link 6', href: 'javascript:void(0)' },
];

export const HomeToggle = ({ children = 'Breadcrumbs', displayHomeIcon, ...args }: IPropTypes) => {
	const items = displayHomeIcon
		? [{ home: true, href: 'javascript:void(0)' }, ...valuesWithoutHomeIcon]
		: valuesWithoutHomeIcon;

	return (
		<>
			<Breadcrumbs items={items} />
		</>
	);
};

export const RefOverrides = () => {
	const myRef = React.createRef();
	const [value, setValue] = React.useState('');
	const [css] = useStyletron();

	const f = function(k: any, v: any) {
		return k && v && typeof v !== 'number' ? '' + v : v;
	};

	return (
		<div>
			<>
				<DSBreadcrumbs
					items={values}
					ref={myRef}
					overrides={{
						Separator: {
							component: () => {
								return <div className="mx-s"> {'--'} </div>;
							},
						},
					}}
				/>
			</>
			<div className="m-xl p-l border rounded">
				<Button
					className="mb-l"
					onClick={() => {
						setValue('Check console log \n -------------------------\n\n' + JSON.stringify(myRef, f, 4));
						console.log(myRef);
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
								Separator: {
									component: '() => { return <div className="mx-s"> {"--"} </div> }',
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

export const ELIS = () => {
	interface IBreadcrumb {
		id: string;
		label: string;
	}

	const breadcrumbs: IBreadcrumb[] = [
		{
			id: 'home',
			label: 'Home',
		},
		{
			id: 'people',
			label: 'People & Communities',
		},
	];

	const [value, setValue] = React.useState<IBreadcrumb>({ id: 'people', label: 'People & Communities' });

	const isCurrentPath = (currentPath: string, path: string): boolean => {
		return currentPath === path;
	};

	return (
		<>
			<DSBreadcrumbs
				overrides={{
					Separator: {
						component: () => {
							return (
								<MIcon
									icon="trending_flat"
									style={{
										marginLeft: '1rem',
										marginRight: '1rem',
										fontWeight: '400',
										fontSize: '2rem',
										color: '#cccccc',
									}}
								></MIcon>
							);
						},
					},
				}}
			>
				{breadcrumbs.map(({ id, label }: IBreadcrumb) => (
					<Link
						href="javascript:void(0)"
						as="button"
						aria-label={label}
						onClick={() => setValue({ id, label })}
						style={
							isCurrentPath(value.id, id)
								? { borderBottom: '0.3rem solid #066AE3', fontWeight: 600 }
								: { borderBottomColor: 'transparent', color: '#546E7A', fontWeight: 600 }
						}
						key={id}
					>
						{label}
					</Link>
				))}
			</DSBreadcrumbs>
		</>
	);
};
