import React, { useState } from 'react';

import { Paginator } from '../index';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { IDummyProps } from '../types';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { withQuery } from '@storybook/addon-queryparams';

export default {
	title: 'Navigation/Paginator',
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
		query: {
			template: 'Label',
		},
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

export const PlaygroundLite = ({ rows = 10, ...args }: IDummyProps) => {
	const [customFirst, setCustomFirst] = useState(0);
	const [customRows, setCustomRows] = useState(rows | 10);
	const [currentPage, setCurrentPage] = useState(1);

	const urlParams = new URLSearchParams(document.location.search);
	const mockedParam = urlParams.get('template');

	const onCustomPageChange = event => {
		setCustomFirst(event.first);
		setCustomRows(event.rows);
		setCurrentPage(event.page + 1);
	};

	return (
		<div className="p-m" style={{ height: '220px' }}>
			<Paginator
				paginatorTemplate={args.paginatorTemplate != 'Label' ? args.paginatorTemplate as any : mockedParam as any}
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
