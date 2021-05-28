import React from 'react';

import { DocBreadcrumbs as _Breadcrumbs, IPropTypes } from './BreadcrumbsDoc';
import { Link } from '../../Link';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Theme, useStyletron } from '../../../Themes';
import { MIcon } from '../../Icon';
import { IItems } from '..';

import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
export default {
	title: 'Drupal/Navigation/Breadcrumbs',
	component: _Breadcrumbs,
	argTypes: {
		collapse: { table: { category: 'Theming and layout' } },
		showTrailingSeparator: { table: { category: 'Theming and layout' } },
		uncollapsedItems: { table: { category: 'Theming and layout' } },
		items: { table: { disable: true } },
		children: { table: { disable: true } },
		id: { table: { disable: true } },
		ref: { table: { disable: true } },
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
export const PlaygroundLite = ({
	items = [
		{ label: 'Services', href: 'javascript:void(0)' },
		{ label: 'Platforms', href: 'javascript:void(0)' },
		{ icon: 'search', label: 'Search', href: 'javascript:void(0)' },
		{ label: 'Technologies', href: 'javascript:void(0)' },
		{ label: 'Prices', href: 'javascript:void(0)' },
		{ label: 'Current' },
	],
	...args
}: IPropTypes) => {
	return (
		<div className="p-m">
			<_Breadcrumbs {...args} items={items}>
				<Link href="javascript:void(0)" iconBefore="home" className="icon-small text-brand-light" />
			</_Breadcrumbs>
		</div>
	);
};
