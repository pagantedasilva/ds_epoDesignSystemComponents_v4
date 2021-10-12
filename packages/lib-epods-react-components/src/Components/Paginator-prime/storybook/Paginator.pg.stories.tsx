import React, { useState } from 'react';

import { Paginator } from '../index';
import '@epo/css-framework/lib/index.min.css';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { IDummyProps } from '../types';
// import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';

export default {
	title: 'Drupal/Navigation/Paginator',
	component: Paginator,
	argTypes: {
		id: { table: { disable: true } },
		className: { table: { disable: true } },
		paginatorTemplate: {
			table: { category: 'Layout properties' },
			type: 'select',
			options: [
				'Label',
				'LabelBorder',
				'GoTo',
				'GoToBorder',
				'GoToLabel',
				'GoToLabelBorder',
				'ButtonsItemsGoTo',
				'ButtonsItemsGoToBorder',
				'ItemsLabel',
				'ItemsLabelBorder',
			],
			defaultValue: 'Label',
		},
		totalRecords: { table: { category: 'Properties' }, defaultValue: 120 },
		rows: { table: { category: 'Properties', readonly: true }, defaultValue: 10 },
		first: { table: { disable: true } },
		page: { table: { disable: true } },
		onPageChange: { table: { disable: true } },
		setCurrentPage: { table: { disable: true } },
		setCustomFirst: { table: { disable: true } },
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
						.sbdocs.sbdocs-content {max-width: none;width: 100%;} .sbdocs.sbdocs-wrapper{padding: 0}  .docstable table  tr th:not(:first-child):not(:last-child), .docstable table tr td:not(:first-child):not(:last-child) { display: none }
						`}
					</style>
					<Primary />
					<ArgsTable story={PRIMARY_STORY} />
				</div>
			),
		},
	},
};

export const PlaygroundLite = ({ rows = 10, ...args }: IDummyProps) => {
	const [customFirst, setCustomFirst] = useState(0);
	const [customRows, setCustomRows] = useState(rows | 10);
	const [currentPage, setCurrentPage] = useState(1);

	const onCustomPageChange = event => {
		setCustomFirst(event.first);
		setCustomRows(event.rows);
		setCurrentPage(event.page + 1);
	};

	return (
		<div className="p-m">
			<Paginator
				paginatorTemplate={args.paginatorTemplate}
				totalRecords={args.totalRecords}
				first={customFirst}
				page={currentPage}
				rows={customRows}
				setCurrentPage={setCurrentPage}
				setCustomFirst={setCustomFirst}
				onPageChange={onCustomPageChange}
			/>
		</div>
	);
};
