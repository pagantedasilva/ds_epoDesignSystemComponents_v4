import React, { useState } from 'react';

import { Paginator } from '../index';
import { IDummyProps } from '../types';

import { ArgsTable, PRIMARY_STORY, Primary } from '@storybook/addon-docs/blocks';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { argTypes } from './config/argTypes';

export default {
	title: 'Navigation/Paginator',
	component: Paginator,
	argTypes: argTypes,
	args: {
		story: 'prod',
	},
	parameters: {
		...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
	},
};

export const PlaygroundLite = ({ rows = 10, ...args }: IDummyProps) => {
	const [customFirst, setCustomFirst] = useState(0);
	const [customRows, setCustomRows] = useState(rows | 10);
	const [currentPage, setCurrentPage] = useState(1);

	const urlParams = new URLSearchParams(document.location.search);
	const mockedParam = urlParams.get('template') || undefined;

	const onCustomPageChange = event => {
		setCustomFirst(event.first);
		setCustomRows(event.rows);
		setCurrentPage(event.page + 1);
	};

	return (
		<div className="p-m" style={{ height: '220px' }}>
			<Paginator
				template={args.template != 'Label' ? args.template : mockedParam}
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
