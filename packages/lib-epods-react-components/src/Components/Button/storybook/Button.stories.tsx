import React from 'react';

import { DocButton as Button, IPropTypes } from './ButtonDoc';
import { Textarea } from '../../Textarea';
import { Button as _Button } from '../';

import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import { useStyletron } from '../../../Themes';
import CheckIcon from '@material-ui/icons/Check';
import KeyboardArrowRightIcon from '@material-ui/icons/KeyboardArrowRight';
//import '../../../Themes/CssFramework/componentsDark/sass/main.scss';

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
export const Dark = ({ children = 'Button', ...args }: IPropTypes) => (
	<div className="dark" epo-theme="dark">
		<Button isSelected>{children}</Button>
	</div>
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
				<Button {...args} theme="minimal">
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
			<Button {...args} theme="tertiary-phantom">
				Print
			</Button>
			<Button {...args} theme="tertiary-phantom" iconAfter="edit">
				Button
			</Button>
			<Button {...args} className="mr-s" iconBefore="print" theme="tertiary-phantom" />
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
