import React from 'react';

import { DocBadge as _Badge, IPropTypes } from './BadgeDoc';
import '@epo/css-framework/lib/index.min.css';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';

import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
export default {
	title: 'Drupal/Information/Badge',
	component: _Badge,
	argTypes: {
		theme: { table: { category: 'Theme and layout' } },
		children: { table: { disable: true } },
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
					<style>
						{
							' .sbdocs.sbdocs-content {max-width: none;width: 99%;} .sbdocs.sbdocs-wrapper{padding: 0}  .docstable table  tr th:not(:first-child):not(:last-child), .docstable table tr td:not(:first-child):not(:last-child) { display: none }'
						}
					</style>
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
export const PlaygroundLite = ({ children = 50, ...args }: IPropTypes) => {
	return (
		<div className="p-m">
			<_Badge {...args}>{children}</_Badge>
		</div>
	);
};
