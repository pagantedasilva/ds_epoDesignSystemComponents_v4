import React, { useState } from 'react';

import { Paginator } from '../index';
import '@epo/css-framework/lib/index.min.css';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { IDummyProps } from '../types';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';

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
				'Toolbar',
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
						{playgroundStyles}
					</style>
					<Primary />
					<ArgsTable story={PRIMARY_STORY} />
				</div>
			),
		},
	},
};

export const PlaygroundLite = ({ ...args }: IDummyProps) => {
	const [customFirst, setCustomFirst] = useState(0);
	const [, setCustomRows] = useState(10);
	const [currentPage, setCurrentPage] = useState(1);
	const [currentToolbarPage, setCurrentToolbarPage] = useState([{ label: 1, id: 1 }]);

	const isToolbarTemplate = args.paginatorTemplate === 'Toolbar';

	const onCustomPageChange = event => {
		setCustomFirst(event.first);
		setCustomRows(event.rows);

		if (isToolbarTemplate) {
			setCurrentToolbarPage([{ label: event.page + 1, id: event.page + 1 }]);
		} else {
			setCurrentPage(event.page + 1);
		}
	};

	return (
		<div className="p-m">
			<Paginator
				paginatorTemplate={args.paginatorTemplate}
				totalRecords={args.totalRecords}
				first={customFirst}
				page={isToolbarTemplate ? currentToolbarPage : currentPage}
				rows={args.rows}
				setCurrentPage={isToolbarTemplate ? setCurrentToolbarPage : setCurrentPage}
				setCustomFirst={setCustomFirst}
				onPageChange={onCustomPageChange}
				{...args}
			/>
		</div>
	);
};
