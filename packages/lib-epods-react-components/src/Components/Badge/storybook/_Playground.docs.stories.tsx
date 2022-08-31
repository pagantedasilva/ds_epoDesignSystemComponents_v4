import React from 'react';
import { Badge, BadgeProps } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { themeColoursArray } from '../../../Utilities/Storybook/_helpers';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
export default {
	title: 'Information/Badge',
	component: Badge,
	argTypes: {
		theme: {
			table: { category: 'Theme and layout' },
			control: {
				type: 'select', options: ['green', 'red', 'grey', 'test', 'pct']
			},
		},
		size: {
			table: { category: 'Theme and layout' },
			control: { type: 'select', options: ['default', 'compact', 'large'] },
			defaultValue: 'default'
		},
		disabled: {
			table: { category: 'Theme and layout' },
			control: { type: 'boolean' },
		},
		children: { table: { category: 'Content' }, defaultValue: "50", control: { type: 'text' } },
		/* id: { table: { disable: true } },
		className: { table: { disable: true } },
		'root-ref': { table: { disable: true } },
		'root-role': { table: { disable: true } },
		'root-tabindex': { table: { disable: true } },
		'root-props': { table: { disable: true } }, */
		backgroundColor: {
			table: { category: 'Theme options' },
			control: { type: 'select', options: themeColoursArray },
		},
		disabledBackgroundColor: {
			table: { category: 'Theme options' },
			control: { type: 'select', options: themeColoursArray },
		},
		textColor: {
			table: { category: 'Theme options' },
			control: { type: 'select', options: themeColoursArray },
		},
		disabledTextColor: {
			table: { category: 'Theme options' },
			control: { type: 'select', options: themeColoursArray },
		},
		borderColor: {
			table: { category: 'Theme options' },
			control: { type: 'select', options: themeColoursArray },
		},
		disabledBorderColor: {
			table: { category: 'Theme options' },
			control: { type: 'select', options: themeColoursArray },
		},
		borderWidth: {
			table: { category: 'Theme options' },
		},
		borderRadius: {
			table: { category: 'Theme options' },
			control: {
				type: 'select', options: [
					'square',
					'rounded',
					'rounded-sm',
					'rounded-lg'],
			},
		},
		borderStyle: {
			table: { category: 'Theme options' },
			control: {
				type: 'select', options: [
					'solid',
					'dashed',
					'dotted'],
			},
		},
		fontSize: {
			table: { category: 'Theme options' },
			control: {
				type: 'select', options: [
					'compact',
					'default'],
			},
		},
		fontWeight: {
			table: { category: 'Theme options' },
			control: {
				type: 'select', options: [
					'regular',
					'semibold',
					'bold'],
			},
		},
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
}


export const Playground = ({ children = 50, theme, disabled, size, ...args }: BadgeProps) => {
	return (
		<div className="p-m">
			<Badge theme={theme} disabled={disabled} size={size} {...args}>{children}</Badge>
		</div>
	);
};
