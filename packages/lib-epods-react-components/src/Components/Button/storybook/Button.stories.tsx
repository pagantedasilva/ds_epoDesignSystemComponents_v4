import React from 'react';

import { DocButton as Button, IPropTypes } from './ButtonDoc';
import { Textarea } from '../../Textarea';
import { Tooltip } from '../../Tooltip';
import { Button as _Button } from '../';
import '@epo/css-framework/lib/index.min.css';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { useStyletron } from '../../../Themes';
import { GridDecorator } from '../../../Utilities/hoc/GridDecorator';
import { FormControl } from '../../Form-control';
import { Link } from '../../Link';
import { MIcon } from '../../Icon';

export default {
	title: 'Basics/Button',
	component: Button,
	argTypes: {
		theme: {
			table: { category: 'Theming and layout' },
			options: ['primary', 'secondary', 'tertiary', 'toggle', 'tertiary-phantom', 'toggle-phantom'],
		},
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

export const Hierarchy = ({ children = 'Button', ...args }: IPropTypes) => {
	return (
		<>
			<Button {...args} theme="tertiary">
				Download
			</Button>
			<Button {...args} theme="toggle" isSelected>
				Full screen
			</Button>
			<Button {...args} theme="secondary">
				Cancel
			</Button>
			<Button {...args}>Send</Button>
		</>
	);
};
Hierarchy.decorators = [GridDecorator(4)];

export const Themes = ({ children = 'Button', ...args }: IPropTypes) => {
	return (
		<>
			<Button {...args}>Primary</Button>
			<Button {...args} theme="secondary">
				Secondary
			</Button>
			<Button {...args} theme="tertiary">
				Tertiary
			</Button>
			<Button {...args} theme="tertiary-phantom">
				Tertiary phantom
			</Button>
		</>
	);
};
Themes.decorators = [GridDecorator(4)];

export const Toggle = ({ children = 'Button', ...args }: IPropTypes) => {
	return (
		<>
			<Button theme="toggle">Closed</Button>
			<Button theme="toggle" isSelected>
				Open
			</Button>
		</>
	);
};
Toggle.decorators = [GridDecorator(2)];

export const Sizes = ({ children = 'Button', ...args }: IPropTypes) => {
	return (
		<>
			<Button {...args}>Primary</Button>
			<Button {...args} size="compact">
				Secondary
			</Button>
			<Button {...args} size="large">
				Tertiary
			</Button>
		</>
	);
};
Sizes.decorators = [GridDecorator(3)];

export const Shapes = ({ children = 'Button', ...args }: IPropTypes) => {
	return (
		<>
			<Button {...args}>default</Button>
			<Button {...args} shape="pill">
				pill
			</Button>
			<Button {...args} shape="round">
				round
			</Button>
			<Button {...args} shape="square">
				square
			</Button>
			<Button {...args} shape="last">
				last
			</Button>
			<Button {...args} shape="first">
				first
			</Button>
		</>
	);
};
Shapes.decorators = [GridDecorator(6)];

export const Icons = ({ children = 'Button', ...args }: IPropTypes) => {
	return (
		<>
			<Button {...args} iconAfter="file_download" theme="toggle">
				Download
			</Button>
			<Button {...args} iconBefore="fullscreen" theme="toggle" isSelected>
				Full screen
			</Button>
			<Tooltip content="Close">
				<span>
					<Button {...args} iconBefore="close" aria-label="Close" theme="secondary" />
				</span>
			</Tooltip>
			<Tooltip content="Close">
				<span>
					<Button {...args} iconBefore="send" aria-label="Send" />
				</span>
			</Tooltip>
		</>
	);
};
//Icons.decorators = [GridDecorator(4)];

export const Phantom = ({ children = 'Button', ...args }: IPropTypes) => {
	return (
		<>
			<Button {...args} theme="tertiary-phantom">
				Print
			</Button>
			<Button {...args} theme="tertiary-phantom" iconAfter="edit">
				Print
			</Button>
			<Tooltip content="Print" placement="bottom">
				<span>
					<Button {...args} iconBefore="print" theme="tertiary-phantom" aria-label="Print" />
				</span>
			</Tooltip>
		</>
	);
};
Phantom.decorators = [GridDecorator(3)];

export const Loading = ({ children = 'Button', ...args }: IPropTypes) => {
	const [started, setStart] = React.useState(false);
	React.useEffect(() => {
		if (started) {
			setTimeout(() => {
				setStart(false);
			}, 3000);
		}
	}, [started]);
	return (
		<>
			<Button {...args} isLoading />
			<Button {...args} isLoading={started} onClick={() => setStart(true)}>
				Click me to start
			</Button>
		</>
	);
};
Loading.decorators = [GridDecorator(2)];

export const AsLink = ({ ...args }: IPropTypes) => {
	return (
		<>
			<Button $as="a" href="https://www.google.com" {...args}>
				Primary Anchor
			</Button>
			<Button $as="a" href="https://www.google.com" theme="secondary" {...args}>
				Secondary Anchor
			</Button>
			<Button $as="a" href="https://www.google.com" theme="tertiary" {...args}>
				Tertiary Anchor
			</Button>

			<Button $as="button" href="https://www.google.com" {...args}>
				Primary Button
			</Button>
			<Button $as="button" href="https://www.google.com" theme="secondary" {...args}>
				Secondary Button
			</Button>
			<Button $as="button" href="https://www.google.com" theme="tertiary" {...args}>
				Tertiary Button
			</Button>
		</>
	);
};
AsLink.decorators = [GridDecorator(3)];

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
			<FormControl label="Ref result">
				<Textarea id="ref" value={value} className={css({ minHeight: '10rem' })}></Textarea>
			</FormControl>
			<FormControl label="Override">
				<Textarea
					id="override"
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
			</FormControl>
		</div>
	);
};
