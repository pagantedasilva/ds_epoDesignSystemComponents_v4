import React from 'react';

import { DocBadge as _Badge, IPropTypes } from './BadgeDoc';
import '@epo/css-framework/lib/index.min.css';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
export default {
	title: 'Drupal/Information/Badge',
	component: _Badge,
	argTypes: {
		theme: { table: { category: 'Theme and layout' } },
		color: { table: { disable: true } },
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
export const PlaygroundLite = ({ textInside, ...args }: IPropTypes & { textInside: string }) => {
	return (
		<div className="p-m">
			<_Badge {...args}>{textInside}</_Badge>
		</div>
	);
};
