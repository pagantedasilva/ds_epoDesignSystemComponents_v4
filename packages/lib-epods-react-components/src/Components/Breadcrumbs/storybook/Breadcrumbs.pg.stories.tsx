import React from 'react';

import { DocBreadcrumbs as _Breadcrumbs, IPropTypes } from './BreadcrumbsDoc';
import { Link } from '../../Link';

import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
export default {
	title: 'Drupal/Navigation/Breadcrumbs',
	component: _Breadcrumbs,
	argTypes: {
		collapse: { table: { category: 'Options' }, defaultValue: true },
		uncollapsedItems: { table: { category: 'Options' }, defaultValue: 2 },
		items: { table: { category: 'Content', disable: true } },
		children: { table: { category: 'Content', disable: true } },
		displayHomeIcon: {
			control: { type: 'boolean' },
			table: { category: 'Non-properties' },
		},
		id: { table: { disable: true } },
		key: { table: { disable: true } },
		ref: { table: { disable: true } },
		className: { table: { disable: true } },
		'root-ref': { table: { disable: true } },
		'root-role': { table: { disable: true } },
		'root-tabindex': { table: { disable: true } },
		'root-props': { table: { disable: true } },
		name: { table: { disable: true } },
		tabIndex: { table: { disable: true } },
		'input-props': { table: { disable: true } },
	},
	parameters: {
		docs: {
			page: () => (
				<div className="docstable">
					<style>
						{`
						.docblock-argstable-body tr[title*="Hide"] td:first-child span {
							color: #333333;
							text-transform: none;
							font-size: var(--epods--font-size-p);
							font-family: var(--epods--font-secondary-semibold);
							font-weight: 100;
							letter-spacing: 0;
						}
						
						.docblock-argstable-body tr[title*="Hide"] td {
							background: #f7f7f7 !important;
							border-bottom: 0.1rem solid #d9d9d9;
						}
						
						.docblock-argstable-body tr:not([title*="Hide"]) td:first-child span {
							font-weight: 100;
						}
						
						tbody.docblock-argstable-body {
							border-radius: 0 !important;
							box-shadow: 0 0 0 0.1rem var(--epods--color-bluegrey-100) !important;
						}
						
						.sbdocs.sbdocs-preview {
							border: 0.1rem solid var(--epods--color-bluegrey-100) !important;
							box-shadow: none;
							border-radius: 0;
						}
						
						.os-content {
							padding-left: 0.6rem !important;
							background: #f7f7f7;
							border-bottom: 0.1rem solid #d9d9d9;
						}
						
						button[title="Reset controls"] {
    border-radius: 0.4rem;
    height: 3rem;
    margin-top: -0.6rem;
    background: white;
    color: var(--epods--color-bluegrey-500);
}

thead.docblock-argstable-head tr th {
    color: #333 !important;
}

.os-content pre {
    background: #333 !important;
    margin-left: -0.6rem;
}
.os-content button {

							height: 3rem;
							width: 3rem;
							border-radius: 0;
							margin-top: 0.5rem;
							margin-left: 0;

							color: #333;
						}
						
						.sbdocs.sbdocs-preview {
							margin-top: 0;
						}
						 .sbdocs.sbdocs-content {max-width: none;width: 99.6%;} .sbdocs.sbdocs-wrapper{padding: 0}  .docstable table  tr th:not(:first-child):not(:last-child), .docstable table tr td:not(:first-child):not(:last-child) { display: none }
						`}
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
		{ label: 'Home', href: 'javascript:void(0)' },
		{ label: 'Services', href: 'javascript:void(0)' },
		{ label: 'Technologies', href: 'javascript:void(0)' },
		{ label: 'Prices', href: 'javascript:void(0)' },
		{ label: 'Offers', href: 'javascript:void(0)' },
		{ label: 'Current' },
	],
	displayHomeIcon,
	...args
}: IPropTypes) => {
	const newItems = displayHomeIcon ? [{ home: true, href: 'javascript:void(0)' }, ...items.slice(1)] : items;

	return (
		<div className="p-m">
			<_Breadcrumbs {...args} items={newItems}></_Breadcrumbs>
		</div>
	);
};
