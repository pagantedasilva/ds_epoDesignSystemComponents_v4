import React from 'react';

import { DocButton as Button, IPropTypes } from './ButtonDoc';
import { Textarea } from '../../Textarea';
import { Button as _Button } from '../';

import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import { useStyletron } from '../../../Themes';
import CheckIcon from '@material-ui/icons/Check';
import KeyboardArrowRightIcon from '@material-ui/icons/KeyboardArrowRight';

export default {
	title: 'Basics/Button',
	component: Button,
	argTypes: {
		theme: { table: { category: 'Theming and layout' } },
		size: { table: { category: 'Theming and layout' } },
		shape: { table: { category: 'Theming and layout' } },
		isSelected: { table: { category: 'Theming and layout' } },
		disabled: { table: { category: 'Theming and layout' } },
		type: { table: { category: 'Theming and layout' } },
		isLoading: { table: { category: 'Theming and layout' } },
		text: { table: { category: 'Content' } },
		children: { table: { category: 'Content' } },
		iconBefore: { table: { category: 'Content' } },
		iconAfter: { table: { category: 'Content' } },
		startEnhancer: { table: { category: 'Content' } },
		endEnhancer: { table: { category: 'Content' } },
		id: { table: { category: 'Element attributes' } },
		ref: { table: { category: 'Element attributes' } },
		href: { table: { category: 'Element attributes' } },
		target: { table: { category: 'Element attributes' } },
		...getStorybookBaseTableConfig,
		onClick: { table: { category: 'Events' }, action: 'clicked' },
		onFocus: { table: { category: 'Events' }, action: 'focused' },
		onBlur: { table: { category: 'Events' }, action: 'blured' },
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

export const Info = ({ children = 'Button', ...args }: IPropTypes) => <Button {...args}>{children}</Button>;
export const Themes = ({ children = 'Button', ...args }: IPropTypes) => {
	return (
		<>
			<Button {...args}>Primary</Button>{' '}
			<Button {...args} theme="secondary">
				Secondary
			</Button>{' '}
			<Button {...args} theme="tertiary">
				Tertiary
			</Button>{' '}
			<Button {...args} theme="tertiary-phantom">
				Tertiary phantom
			</Button>
		</>
	);
};
export const Toggle = ({ children = 'Button', ...args }: IPropTypes) => {
	return (
		<>
			<Button theme="toggle" className="mr-s">
				Toggle
			</Button>
			<Button theme="toggle" isSelected>
				Toggle
			</Button>
			<hr />
			<Button theme="toggle-phantom" className="mr-s">
				Toggle phantom
			</Button>
			<Button theme="toggle-phantom" isSelected>
				Toggle phantom
			</Button>
		</>
	);
};
export const Sizes = ({ children = 'Button', ...args }: IPropTypes) => {
	return (
		<>
			<Button {...args} className="mr-s">
				Primary
			</Button>
			<Button {...args} className="mr-s" size="compact">
				Secondary
			</Button>
			<Button {...args} size="large">
				Tertiary
			</Button>
		</>
	);
};
export const Shapes = ({ children = 'Button', ...args }: IPropTypes) => {
	return (
		<>
			<Button {...args} className="mr-s">
				default
			</Button>
			<Button {...args} className="mr-s" shape="pill">
				pill
			</Button>
			<Button {...args} className="mr-s" shape="round">
				round
			</Button>
			<Button {...args} className="mr-s" shape="square">
				square
			</Button>
			<Button {...args} className="mr-s" shape="last">
				last
			</Button>
			<Button {...args} className="mr-s" shape="first">
				first
			</Button>
		</>
	);
};
export const Icons = ({ children = 'Button', ...args }: IPropTypes) => {
	return (
		<>
			<Button {...args} className="mr-s" startEnhancer={<CheckIcon className="icon-small" />}>
				Befores
			</Button>
			<Button {...args} className="mr-s" endEnhancer={<KeyboardArrowRightIcon className="icon-small" />}>
				Afters
			</Button>
			<Button
				{...args}
				className="mr-s"
				startEnhancer={<CheckIcon className="icon-small" />}
				aria-label="action_name"
			/>
		</>
	);
};
export const Loading = ({ children = 'Button', ...args }: IPropTypes) => {
	return (
		<>
			<Button {...args} className="mr-s" isLoading />
			<Button {...args} className="mr-s" isLoading>
				After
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
			<_Button
				className="mr-s"
				ref={myRef}
				onClick={() => {
					setValue(JSON.stringify(myRef, f, 4));
				}}
				overrides={{
					BaseButton: {
						style: { backgroundColor: 'red', height: '2.4rem', fontFamily: 'var(--epods--font-secondary)' },
					},
				}}
			>
				Press to get the REF
			</_Button>
			<h4>Ref result</h4>
			<Textarea value={value} className={css({ minHeight: '10rem' })}></Textarea>
			<h4>Override</h4>
			<Textarea
				className={css({ minHeight: '30rem' })}
				value={JSON.stringify(
					{
						BaseButton: {
							style: {
								backgroundColor: 'red',
								height: '2.4rem',
								fontFamily: 'var(--epods--font-secondary)',
							},
						},
					},
					null,
					4,
				)}
			></Textarea>
		</div>
	);
};
