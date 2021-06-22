import React from 'react';
import { render, screen } from '@testing-library/react';

import { DataTree } from '../..';
import { Column } from '../../Column';
import { Input } from '../../Input';
import { Button } from '../../Button';
import { Link } from '../../Link';
import { data } from '../exampleData';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('DataTree component', () => {
	const testId = 'epo-data-tree';

	test('is rendered', () => {
		const DataTreeWithTheme = wrappedWithTheme(
			<DataTree testId={testId} value={data} selectionMode="checkbox">
				<Column
					field="title"
					header="Title header"
					expander
					filter
					filterMatchMode="contains"
					sortable
				></Column>
			</DataTree>,
		);

		render(<DataTreeWithTheme />);
		expect(screen.getByTestId('epo-data-tree')).toMatchSnapshot();
		expect(screen.getByText('Title header')).toBeInTheDocument();
	});

	const CustomHeader = (
		<>
			<div className="p-treetable-title p-treetable-divider">
				<h3>Table title</h3>
				<div className="p-treetable-search">
					<Input type="search" placeholder="Global Search" aria-label="Real label" iconBefore="search" />
				</div>
			</div>
			<div className="p-treetable-buttons p-treetable-divider flex">
				<h5 className="mr-m">3 Selected</h5>
				<Button theme="tertiary" className="mr-m">
					Button
				</Button>
				<Link className="mr-m">This is a link</Link>
			</div>
		</>
	);

	test('is rendered with react node header', () => {
		const DataTreeWithTheme = wrappedWithTheme(
			<DataTree testId={`${testId}-header`} value={data} data-epo="epo-table" selectionMode="checkbox">
				<Column
					field="title"
					header={CustomHeader}
					expander
					filter
					filterMatchMode="contains"
					sortable
				></Column>
			</DataTree>,
		);
		render(<DataTreeWithTheme />);
		expect(screen.getByTestId('epo-data-tree-header')).toMatchSnapshot();
	});

	test('is filtered', () => {
		const DataTreeWithTheme = wrappedWithTheme(
			<DataTree testId={`${testId}-filter`} value={data} data-epo="epo-table" selectionMode="checkbox">
				<Column
					field="title"
					header="Title header"
					expander
					filter
					filterMatchMode="contains"
					sortable
				></Column>
			</DataTree>,
		);

		render(<DataTreeWithTheme />);
		expect(screen.getByTestId('epo-data-tree-filter')).toMatchSnapshot();
	});

	test('is rendered with data', () => {
		const DataTreeWithTheme = wrappedWithTheme(
			<DataTree testId={`${testId}-data`} value={data} data-epo="epo-table" selectionMode="checkbox">
				<Column
					field="title"
					header="Title header"
					expander
					filter
					filterMatchMode="contains"
					sortable
				></Column>
			</DataTree>,
		);

		render(<DataTreeWithTheme />);
		expect(screen.getByTestId('epo-data-tree-data')).toMatchSnapshot();
	});
});
