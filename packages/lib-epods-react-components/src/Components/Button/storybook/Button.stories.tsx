import React from 'react';
import { Button, IPropTypes } from './ButtonDoc';
import { Textarea } from '../../Textarea';
import { Button as _Button } from '../';
import { Button as BaseButton, ButtonProps } from '../base';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { useStyletron } from '../../../Themes';
import { Link } from '../../Link';

export default {
	title: 'Basics/Button',
	component: Button,
	argTypes: {
		theme: {
			table: { category: 'Theming and layout' },
			options: ['primary', 'secondary', 'tertiary', 'toggle', 'tertiary-phantom', 'toggle-phantom', 'outline'],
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

export const Info = ({ children = 'Button', ...args }: IPropTypes) => (
	<Button {...args} className="m-l">
		{children}
	</Button>
);

export const Hierarchy = ({ children = 'Button', ...args }: IPropTypes) => {
	return (
		<div style={{ display: 'flex', justifyContent: 'space-between' }}>
			<div>
				<Button {...args} theme="tertiary">
					Download
				</Button>{' '}
				<Button {...args} theme="toggle" isSelected>
					Full screen
				</Button>{' '}
				<Button {...args} theme="tertiary-phantom">
					Read more
				</Button>{' '}
			</div>
			<div>
				<Button {...args} theme="secondary">
					Cancel
				</Button>{' '}
				<Button {...args}>Send</Button>{' '}
			</div>
		</div>
	);
};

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
				Closed
			</Button>
			<Button theme="toggle" isSelected>
				Open
			</Button>
		</>
	);
};

export const Sizes = ({ children = 'Button', ...args }: IPropTypes) => {
	return (
		<>
			<div className="mb-s">
				<Button {...args} size="large" className="mr-s">
					Large
				</Button>
				<Button {...args} className="mr-s">
					Default
				</Button>
				<Button {...args} className="mr-s" size="compact">
					Compact
				</Button>
				<Button {...args} className="mr-s" size="mini">
					Mini
				</Button>
			</div>
			<div className="mb-s">
				<Button {...args} iconBefore="create" size="large" className="mr-s">
					Large
				</Button>
				<Button {...args} iconBefore="create" className="mr-s">
					Default
				</Button>
				<Button {...args} iconBefore="create" className="mr-s" size="compact">
					Compact
				</Button>
				<Button {...args} iconBefore="create" className="mr-s" size="mini">
					Mini
				</Button>
			</div>
			<div className="mb-s">
				<Button {...args} iconBefore="create" size="large" className="mr-s" />
				<Button {...args} iconBefore="create" className="mr-s" />
				<Button {...args} iconBefore="create" className="mr-s" size="compact" />
				<Button {...args} iconBefore="create" className="mr-s" size="mini" />
			</div>
		</>
	);
};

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
export const Icons = ({ children = 'Button', ...args }: IPropTypes) => {
	return (
		<>
			<Button {...args} className="mr-s" iconAfter="file_download" theme="toggle">
				Download
			</Button>
			<Button {...args} className="mr-s" iconBefore="fullscreen" theme="toggle" isSelected>
				Full screen
			</Button>
			<Button {...args} className="mr-s" iconBefore="close" aria-label="action_name" theme="secondary" />
			<Button {...args} className="mr-s" iconBefore="send" aria-label="action_name" />
		</>
	);
};
export const Phantom = ({ children = 'Button', ...args }: IPropTypes) => {
	return (
		<>
			<div className="mb-m">
				<Button {...args} theme="tertiary-phantom" iconBefore="star">
					Favourites
				</Button>
			</div>
			<div className="mb-m">
				<Button {...args} theme="tertiary-phantom" iconBefore="search">
					Search
				</Button>
			</div>
			<div className="mb-m">
				<Button {...args} className="mr-s" iconBefore="person" theme="tertiary-phantom">
					User
				</Button>
			</div>
		</>
	);
};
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
			<Button {...args} className="mr-s" isLoading />
			<Button {...args} className="mr-s" isLoading={started} onClick={() => setStart(true)}>
				Start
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
						style: { backgroundColor: 'red', height: '2.4rem', fontFamily: 'var(--epods--font-base)' },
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
								fontFamily: 'var(--epods--font-base)',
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

export const BaseComponent = ({ children = 'Button', ...args }: ButtonProps) => {
	return (
		<>
			<BaseButton {...args}>Primary</BaseButton>{' '}
			<BaseButton kind="secondary" {...args}>
				Secondary
			</BaseButton>{' '}
			<BaseButton kind="tertiary" {...args}>
				Tertiary
			</BaseButton>{' '}
		</>
	);
};
