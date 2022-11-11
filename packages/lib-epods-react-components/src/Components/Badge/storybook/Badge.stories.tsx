import React from 'react';

import { Badge, BadgeProps } from '../';

import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Button } from '../../Button';
import { Textarea } from '../../Textarea';
import { useStyletron } from '../../../Themes';
import { FormControl } from '../../Form-control';
import { BadgeColors } from '../types';

export default {
	title: 'Information/Badge',
	component: Badge,
	argTypes: {
		theme: { table: { category: 'Theme and layout' } },
		size: {
			table: { category: 'Theme and layout' },
			control: { type: 'radio' },
			options: ['default', 'compact'],
		},
		children: { table: { category: 'Content' } },
		id: { table: { category: 'Root item properties' } },
		...getStorybookBaseTableConfig,
	},
	parameters: {
		docs: {
			source: {
				// type: 'code' // It shows all code of story not only the badge definition
			},
			description: {
				component: '',
			},
		},
	},
};
export const Info = ({ children = 50, size, ...args }: BadgeProps) => {
	return (
		<>
			<Badge size={size} {...args}>
				{children}
			</Badge>
		</>
	);
};
export const Themes = ({
	children = (
		<>
			<b>Badge -</b>&nbsp;<span style={{ fontFamily: 'var(--epods--font-base)' }}>123</span>
		</>
	),
	size,
	...args
}: BadgeProps) => {
	const themes: BadgeColors[] = [
		'green',
		'red',
		'blue',
		'grey',
		'default',
		'lightindigo',
		'lightpurple',
		'lightblue',
		'lightneutral',
		'lightamber',
		'outline',
	];
	const themesDisabled: BadgeColors[] = ['green', 'red', 'blue', 'grey'];
	return (
		<>
			<div className="d-flex flex-wrap">
				{themes.map(theme => (
					<div key={theme}>
						<p className="mt-s mb-s">{theme}</p>
						<Badge className="mr-l mb-m" size={size} theme={theme} disabled={false} {...args}>
							{children}
						</Badge>
					</div>
				))}
			</div>

			<div className="d-flex flex-column">
				<h2>Disabled</h2>
				<div className="d-flex flex-wrap">
					{themesDisabled.map(theme => (
						<div key={theme}>
							<p className="mt-s mb-s">{theme}</p>
							<Badge className="mr-l  mb-m" size={size} theme={theme} disabled={true} {...args}>
								{children}
							</Badge>
						</div>
					))}
				</div>
			</div>
		</>
	);
};

export const Placement = ({ children = 50, ...args }: BadgeProps) => {
	const [css] = useStyletron();
	return (
		<>
			<Button iconBefore="search">
				<Badge theme="green" className={`position-absolute ${css({ right: '-25%', top: '-25%' })}`}>
					1
				</Badge>
			</Button>
		</>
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
			<>
				<Badge ref={myRef} className={css({ backgroundColor: 'purple' })}>
					50
				</Badge>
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
						className={`mb-l ${css({ minHeight: '200px' })}`}
					></Textarea>
					s
				</FormControl>

				<FormControl label="Override">
					<Textarea
						id="override"
						readOnly
						className={css({ minHeight: '300px' })}
						value={'Customizable via className: \n\n className={css({ backgroundColor: "purple" })}'}
					></Textarea>
				</FormControl>
			</div>
		</div>
	);
};
