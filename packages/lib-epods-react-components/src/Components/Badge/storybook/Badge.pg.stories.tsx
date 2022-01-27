import React from 'react';
import { Badge, IPropTypes } from './BadgeDoc';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
export default {
	title: 'Drupal/Information/Badge',
	component: Badge,
	argTypes: {
		theme: { table: { category: 'Theme and layout' }, options: ['green', 'red', 'grey'] },
		color: { table: { disable: true }, control: { type: 'color' } },
		children: { table: { disable: true } },
		textInside: { table: { category: 'Non-properties' }, defaultValue: '50', type: 'string' },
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
export const PlaygroundLite = ({ children = 50, theme, ...args }: IPropTypes) => {
	return (
		<div className="p-m">
			<Badge theme={theme}>{children}</Badge>
		</div>
	);
};
