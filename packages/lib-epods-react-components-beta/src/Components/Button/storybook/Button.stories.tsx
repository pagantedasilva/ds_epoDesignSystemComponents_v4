import React from 'react';

import { DocButton as Button, IPropTypes } from './ButtonDoc';
import '@epo/css-framework-alpha/lib/index.min.css';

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
		iconBefore: { table: { category: 'Content' } },
		iconAfter: { table: { category: 'Content' } },
		startEnhancer: { table: { category: 'Content' } },
		endEnhancer: { table: { category: 'Content' } },
		name: { table: { category: 'Element attributes' } },
		href: { table: { category: 'Element attributes' } },
		target: { table: { category: 'Element attributes' } },
		role: { table: { category: 'Element attributes' } },
		tabIndex: { table: { category: 'Element attributes' } },
		ariaLabel: { table: { category: 'Element attributes' } },
		id: { table: { category: 'Generic attributes' } },
		className: { table: { category: 'Generic attributes' } },
		HtmlKey: { table: { category: 'Generic attributes' } },
		HtmlRef: { table: { category: 'Generic attributes' } },
		HtmlTitle: { table: { category: 'Generic attributes' } },
		'aria-attr': { table: { category: 'Generic attributes' } },
		'data-attr': { table: { category: 'Generic attributes' } },
		autoFocus: { table: { category: 'Button HTML attributes' } },
		form: { table: { category: 'Button HTML attributes' } },
		formAction: { table: { category: 'Button HTML attributes' } },
		formEncType: { table: { category: 'Button HTML attributes' } },
		formMethod: { table: { category: 'Button HTML attributes' } },
		formNoValidate: { table: { category: 'Button HTML attributes' } },
		formTarget: { table: { category: 'Button HTML attributes' } },
		value: { table: { category: 'Button HTML attributes' } },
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
			<Button {...args} theme="toggle">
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
export const Props = ({ children = 'Button', ...args }: IPropTypes) => {
	return (
		<>
			<Button
				{...args}
				id="button-id"
				role="link"
				href="#"
				data-any="data-attribute"
				aria-label="button-label"
				name="button-name"
				type="submit"
				aria-whatever="aria-attribute"
				tabIndex="0"
			>
				Primary
			</Button>
			<br />
			<pre>
				&lt;Button
				<br />
				&nbsp;&nbsp;&nbsp;id="button-id"
				<br />
				&nbsp;&nbsp;&nbsp;role="button-role"
				<br />
				&nbsp;&nbsp;&nbsp;data-any="data-attribute"
				<br />
				&nbsp;&nbsp;&nbsp;aria-label="button-label"
				<br />
				&nbsp;&nbsp;&nbsp;name="button-name"
				<br />
				&nbsp;&nbsp;&nbsp;type="submit"
				<br />
				&nbsp;&nbsp;&nbsp;aria-whatever="aria-attribute"
				<br />
				&nbsp;&nbsp;&nbsp;tabIndex="16"&gt;
				<br />
				Primary
				<br />
				&lt;/Button&gt;
			</pre>
		</>
	);
};
