import React from 'react';

import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { SplitButton } from '..';

export default {
	title: 'Drupal/Basics/Split-button',
	component: SplitButton,
	argTypes: {
		theme: {
			table: { category: 'Theming and layout' },
			options: ['primary', 'secondary', 'tertiary', 'toggle'],
		},
		size: {
			table: { category: 'Theming and layout' },
			control: { type: 'radio' },
			options: ['mini', 'compact', 'default', 'large'],
		},
	},
	parameters: {
		docs: {
			page: () => (
				<div className="docstable">
					<style>{playgroundStyles}</style>
					{/* <Title />
			<Subtitle />
			<Description /> */}
					<Primary />
					<ArgsTable story={PRIMARY_STORY} />
					{/* <Stories /> */}
				</div>
			),
		},
	},
};

export const PlaygroundLite = ({
	label,
	items = [
		{ label: 'Send', icon: 'send' },
		{ label: 'Preview', icon: false },
		{ label: 'Save', icon: false },
	],
	...args
}) => {
	return <SplitButton {...args} label={label} items={items} />;
};
