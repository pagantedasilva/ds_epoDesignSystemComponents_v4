import React from 'react';

import { DocButton as _Button, IPropTypes } from './ButtonDoc';
import '@epo/css-framework/lib/index.min.css';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
export default {
	title: 'Drupal/Basics/Button',
	component: _Button,
	argTypes: {
		theme: { table: { category: 'Theming and layout' } },
		size: { table: { category: 'Theming and layout' } },
		shape: { table: { category: 'Theming and layout' } },
		isSelected: { table: { category: 'Theming and layout' } },
		disabled: { table: { category: 'Theming and layout' } },
		type: { table: { disable: true } },
		isLoading: { table: { category: 'Theming and layout' } },
		text: { table: { disable: true } },
		children: { table: { disable: true } },
		iconBefore: { table: { category: 'Content' } },
		iconAfter: { table: { category: 'Content' } },
		startEnhancer: { table: { disable: true } },
		endEnhancer: { table: { disable: true } },
		id: { table: { disable: true } },
		ref: { table: { disable: true } },
		href: { table: { disable: true } },
		target: { table: { disable: true } },
		onClick: { table: { disable: true }, action: 'clicked' },
		onFocus: { table: { disable: true }, action: 'focused' },
		onBlur: { table: { disable: true }, action: 'blured' },
		'root-ref': { table: { disable: true } },
		'root-role': { table: { disable: true } },
		'root-tabindex': { table: { disable: true } },
		'root-props': { table: { disable: true } },
		mode: { table: { disable: true } },
		key: { table: { disable: true } },
		className: { table: { disable: true } },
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

export const PlaygroundLite = ({ children = 'Button', ...args }: IPropTypes) => (
	<div className="p-m">
		<_Button {...args}>{children}</_Button>
	</div>
);
