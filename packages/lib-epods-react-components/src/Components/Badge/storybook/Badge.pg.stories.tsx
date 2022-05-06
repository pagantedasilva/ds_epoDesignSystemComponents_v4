import React from 'react';
import { Badge, BadgeProps } from '../';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
export default {
	title: 'Drupal/Information/Badge',
	component: Badge,
	argTypes: {
		theme: { table: { category: 'Theming and layout' }, options: ['green', 'red', 'grey'] },
		color: { table: { disable: true }, control: { type: 'color' } },
		size: {
			table: { category: 'Theming and layout' },
			control: { type: 'select', options: ['default', 'compact', 'large'] },
			defaultValue: 'default'
		},
		disabled: {
			table: { category: 'Theming and layout' },
			options: [true, false],
			control: { type: 'radio', options: [true, false] },
		},
		children: { table: { category: 'Content' }, defaultValue: "50", control: { type: 'text' } },
		id: { table: { disable: true } },
		className: { table: { disable: true } },
		'root-ref': { table: { disable: true } },
		'root-role': { table: { disable: true } },
		'root-tabindex': { table: { disable: true } },
		'root-props': { table: { disable: true } },
	},
	parameters: {
		docs: {
			page: () => (
				<div className="docstable">
					<style>{playgroundStyles}</style>
					<Primary />
					<ArgsTable story={PRIMARY_STORY} />
				</div>
			),
		},
	},
};
export const PlaygroundLite = ({ children = 50, theme, disabled, size, ...args }: BadgeProps) => {
	return (
		<div className="p-m">
			<Badge theme={theme} disabled={disabled} size={size}>{children}</Badge>
		</div>
	);
};
