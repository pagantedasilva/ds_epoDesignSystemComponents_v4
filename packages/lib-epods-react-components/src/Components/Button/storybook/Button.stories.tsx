import React from 'react';

import { DocButton as Button, IPropTypes } from './ButtonDoc';
import '@epo/css-framework/lib/index.min.css';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';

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
			<Button {...args} className="mr-s" iconBefore="warning">
				Before
			</Button>
			<Button {...args} className="mr-s" iconAfter="check">
				After
			</Button>
			<Button {...args} className="mr-s" iconBefore="edit" aria-label="action_name" />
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

export const AsLink = ({ ...args }: IPropTypes) => {
	return (
		<>
			<div className="mb-m">
				<Button $as="a" href="https://www.google.com" {...args} className="mr-s">
					Primary Anchor
				</Button>
				<Button $as="a" href="https://www.google.com" theme="secondary" {...args} className="mr-s">
					Secondary Anchor
				</Button>
				<Button $as="a" href="https://www.google.com" theme="tertiary" {...args} className="mr-s">
					Tertiary Anchor
				</Button>
			</div>
			<div className="mb-">
				<Button $as="button" href="https://www.google.com" {...args} className="mr-s">
					Primary Button
				</Button>
				<Button $as="button" href="https://www.google.com" theme="secondary" {...args} className="mr-s">
					Secondary Button
				</Button>
				<Button $as="button" href="https://www.google.com" theme="tertiary" {...args} className="mr-s">
					Tertiary Button
				</Button>
			</div>
		</>
	);
};
