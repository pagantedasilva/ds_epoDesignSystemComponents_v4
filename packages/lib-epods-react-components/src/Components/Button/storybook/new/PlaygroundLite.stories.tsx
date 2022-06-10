import React from 'react';

import { Button, ButtonProps } from '../..';
import { DocsContainer } from '@storybook/addon-docs/blocks';
import { Primary, ArgsTable, Title, Subtitle, Description, PRIMARY_STORY, Stories, Story } from '@storybook/addon-docs/blocks';
import { playgroundStyles } from '../../../../Utilities/utils/Storybook/Customs';
import { argTypes } from './argTypes'
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
import { BaseProvider, Theme, useStyletron } from '../../../../Themes/';
import { Sidebar, SidebarItem, SidebarGroup, SidebarGroupProps, SideBarProps } from '../../../Sidebar';
import { Header } from '../../../Header';
import { Tabs } from '../../../Tabs';
import { Decorator } from './DocsDecorator';
import { OpenInNew } from '../../../../Icons/OpenInNew';
import { Spinner } from '../../..//Spinner';
import { examplesJson, infoDescription } from './examplesConfig'

const engine = new Styletron({ prefix: 'epo-gsb-' });
export default {
	title: 'Button',
	component: Button,
	argTypes: argTypes,
	args: {
		story: "prod" // STORYBOOK :: SEARCH AND REPLACE
	},
	parameters: {
		...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription)
	},
};

export const PlaygroundLite = ({ children, ...args }: ButtonProps) => (
	<div className="p-m">
		<Button {...args}>{children}</Button>
	</div>
);

/* 
export const Themes = ({ children, ...args }: ButtonProps) => {
	return (
		<>
			<Button className="mr-m mb-m">Primary</Button>
			<Button className="mr-m mb-m" theme="secondary">
				Secondary
			</Button>
			<Button className="mr-m mb-m" theme="tertiary">
				Tertiary
			</Button>
			<Button className="mr-m mb-m" theme="tertiary-phantom">
				Tertiary phantom
			</Button>
			<Button className="mr-m mb-m" theme="toggle">
				Toggle
			</Button>
			<Button className="mr-m mb-m" theme="toggle-phantom">
				Toggle phantom
			</Button>
			<Button className="mr-m mb-m" theme="minimal">
				Minimal
			</Button>
		</>
	);
};

export const Hierarchy = ({ children, ...args }: ButtonProps) => {
	return (
		<div style={{ display: 'flex', justifyContent: 'space-between' }}>
			<div>
				<Button className="mr-m mb-m" theme="tertiary">
					Download
				</Button>
				<Button className="mr-m mb-m" theme="toggle" isSelected>
					Full screen
				</Button>
				<Button className="mr-m mb-m" theme="tertiary-phantom">
					Read more
				</Button>
			</div>
			<div>
				<Button className="mr-m mb-m" theme="secondary">
					Cancel
				</Button>
				<Button className="mr-m mb-m">Send</Button>
			</div>
		</div>
	);
};


export const Toggle = ({ children, ...args }: ButtonProps) => {
	return (
		<>
			<Button theme="toggle" className="mr-m mb-m">
				Closed
			</Button>
			<Button theme="toggle" className="mr-m mb-m" isSelected>
				Open
			</Button>
		</>
	);
};


export const Sizes = ({ children, ...args }: ButtonProps) => {
	return (
		<>
			<div className="mb-s">
				<Button size="large" className="mr-m mb-m">
					Large
				</Button>
				<Button className="mr-m mb-m">
					Default
				</Button>
				<Button className="mr-m mb-m" size="compact">
					Compact
				</Button>
				<Button className="mr-m mb-m" size="mini">
					Mini
				</Button>
			</div>
			<div className="mb-s">
				<Button iconBefore="mode_edit" size="large" className="mr-m mb-m">
					Large
				</Button>
				<Button iconBefore="mode_edit" className="mr-m mb-m">
					Default
				</Button>
				<Button iconBefore="mode_edit" className="mr-m mb-m" size="compact">
					Compact
				</Button>
				<Button iconBefore="mode_edit" className="mr-m mb-m" size="mini">
					Mini
				</Button>
			</div>
			<div className="mb-s">
				<Button iconBefore="mode_edit" size="large" className="mr-m mb-m" aria-label="Edit" />
				<Button iconBefore="mode_edit" className="mr-m mb-m" aria-label="Edit" />
				<Button iconBefore="mode_edit" className="mr-m mb-m" size="compact" aria-label="Edit" />
				<Button iconBefore="mode_edit" className="mr-m mb-m" size="mini" aria-label="Edit" />
			</div>
		</>
	);
};


export const Shapes = ({ children, ...args }: ButtonProps) => {
	return (
		<>
			<Button className="mr-m mb-m">default</Button>
			<Button shape="pill" className="mr-m mb-m">
				pill
			</Button>
			<Button shape="round" className="mr-m mb-m">
				round
			</Button>
			<Button shape="square" className="mr-m mb-m">
				square
			</Button>
			<Button shape="last" className="mr-m mb-m">
				last
			</Button>
			<Button shape="first" className="mr-m mb-m">
				first
			</Button>
		</>
	);
};
export const Icons = ({ children, ...args }: ButtonProps) => {
	return (
		<>
			<Button className="mr-m mb-m" iconAfter="warning_outline" theme="toggle">
				Download
			</Button>
			<Button className="mr-m mb-m" iconBefore="fullscreen" theme="toggle" isSelected>
				Full screen
			</Button>
			<Button className="mr-m mb-m" iconBefore="close" aria-label="action_name" theme="secondary" />
			<Button className="mr-m mb-m" iconBefore="send" aria-label="action_name" />
		</>
	);
};
export const Phantom = ({ children, ...args }: ButtonProps) => {
	return (
		<>
			<div className="mb-m">
				<Button theme="tertiary-phantom" iconBefore="star">
					Favourites
				</Button>
			</div>
			<div className="mb-m">
				<Button theme="tertiary-phantom" iconBefore="search">
					Search
				</Button>
			</div>
			<div className="mb-m">
				<Button iconBefore="person" theme="tertiary-phantom">
					User
				</Button>
			</div>
		</>
	);
};
export const Loading = ({ children, ...args }: ButtonProps) => {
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
			<Button className="mr-m mb-m" startEnhancer={() => <Spinner theme='inherit' />} text="loading..." />
			<Button className="mr-m mb-m" isLoading={started} onClick={() => setStart(true)}>
				Start
			</Button>
		</>
	);
};

export const AsLink = ({ children, ...args }: ButtonProps) => {
	return (
		<>
			<div className="mb-m">
				<Button $as="a" href="#" target="_black" iconAfter="open_in_new" className="mr-m mb-m">
					Primary Anchor
				</Button>
				<Button $as="a" href="#" target="_black" iconAfter="open_in_new" theme="secondary" className="mr-m mb-m">
					Secondary Anchor
				</Button>
				<Button $as="a" href="#" target="_black" iconAfter="open_in_new" theme="tertiary" className="mr-m mb-m">
					Tertiary Anchor
				</Button>
			</div>
		</>
	);
}; */