import React from 'react';

import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { SplitButton } from '..';

export default {
	title: 'Drupal/Basics/Split-button-component-experimental',
	component: SplitButton,
	argTypes: {
		size: {
			table: { category: 'Theming and layout' },
			control: { type: 'radio' },
			options: ['mini', 'compact', 'default', 'large'],
		},
		theme: {
			table: { category: 'Non-properties' },
			options: ['primary', 'secondary', 'tertiary', 'toggle'],
		},
		template: {
			table: { category: 'Non-properties' },
			options: [
				'Static button',
				'Changing label in button',
				'Changing label in button from option',
				'Toggle button',
			],
			defaultValue: 'Static button',
			description: 'Select a pattern',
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
