import React from 'react';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { DataTree, Badge, Button, Column } from '../..';
import { Tag } from '../../Tag';
import { Input } from '../../Input';
import { Link } from '../../Link';
import { data } from '../exampleData';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

const DataTreeComponent = (props: any) => {
	const onChange = jest.fn((event: any) => event.value);
	const onSelectionChange = jest.fn((event: any) => event.value);

	const textBodyTemplate = (value: { data: { text: string } }) => {
		return <p>{value.data.text}</p>;
	};
	const descriptionBodyTemplate = (value: { data: { description: string } }) => {
		return <p>{value.data.description}</p>;
	};
	const tagBodyTemplate = (value: { data: { tag: string } }) => {
		return <Tag closeable={false}>{value.data.tag}</Tag>;
	};
	const linkBodyTemplate = (value: { data: { link: string } }) => {
		return <Link>{value.data.link}</Link>;
	};
	const badgeBodyTemplate = (value: { data: { badge: string } }) => {
		return <Badge theme="grey">{value.data.badge}</Badge>;
	};
	const buttonBodyTemplate = (value: { data: { button: string } }) => {
		return <Button theme="tertiary">{value.data.button}</Button>;
	};

	const header = (
		<>
			<div className="p-treetable-title p-treetable-divider">
				<h3>Table title</h3>
				<div className="p-treetable-search">
					<Input
						type="search"
						onChange={onChange}
						placeholder="Global Search"
						aria-label="Real label"
						iconBefore="search"
					/>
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

	const footerBar = <h6 className="my-s">Showing {5} items</h6>;

	return (
		<DataTree
			rootProps={props.rootProps}
			paginator={props.paginator}
			alwaysShowPaginator={props.alwaysShowPaginator}
			paginatorTemplate="Label"
			rowsPerPage={5}
			value={data}
			testId={props.testId}
			data-epo="epo-data-tree"
			header={header}
			footer={footerBar}
			stripped={true}
			emptyMessage="No records found."
			selectionMode="checkbox"
			onSelectionChange={onSelectionChange}

		>
			<Column
				field="text"
				header="Subtitle"
				body={textBodyTemplate}
				filter
				filterPlaceholder="Placeholder"
				sortable
				filterMatchMode="contains"
				filterField="data.text"
				sortField="data.text"
			/>
			<Column
				field="tag"
				header="Subtitle"
				body={tagBodyTemplate}
				filter
				filterPlaceholder="Placeholder"
				sortable
				filterMatchMode="contains"
				filterField="data.tag"
				sortField="data.tag"
			/>
			<Column
				field="description"
				header="Subtitle"
				body={descriptionBodyTemplate}
				filter
				filterPlaceholder="Placeholder"
				sortable
				filterMatchMode="contains"
				filterField="data.description"
				sortField="data.description"
			/>
			<Column
				field="link"
				header="Subtitle"
				body={linkBodyTemplate}
				filter
				filterPlaceholder="Placeholder"
				sortable
				filterMatchMode="contains"
				filterField="data.link"
				sortField="data.link"
			/>
			<Column
				field="badge"
				header="Subtitle"
				body={badgeBodyTemplate}
				filter
				filterPlaceholder="Placeholder"
				sortable
				filterMatchMode="contains"
				filterField="data.badge"
				sortField="data.badge"
			/>
			<Column
				field="button"
				header="Subtitle"
				body={buttonBodyTemplate}
				filter
				filterPlaceholder="Placeholder"
				sortable
				filterMatchMode="contains"
				filterField="data.button"
				sortField="data.button"
			/>
		</DataTree>
	);
};

describe('DataTree component', () => {
	const testId = 'epo-data-tree';
	const DataTreeWithThemeDefault = wrappedWithTheme(<DataTreeComponent testId={testId} />);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	xtest('has no a11y errors', async () => {
		const { container } = render(<DataTreeWithThemeDefault />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered', () => {
		render(<DataTreeWithThemeDefault />);
		expect(screen.getByTestId('epo-data-tree')).toMatchSnapshot();
		expect(screen.getByText('Table title')).toBeInTheDocument();
		expect(screen.getByText('Cloud text')).toBeInTheDocument();
		expect(screen.getByText('Downloads text')).toBeInTheDocument();
		expect(screen.getByText('Desktop text')).toBeInTheDocument();
		expect(screen.getByText('Tag 4')).toBeInTheDocument();
	});

	xtest('filters the data', () => {
		const DataTreeWithTheme = wrappedWithTheme(<DataTreeComponent testId={`${testId}-filter`} />);
		const { container } = render(<DataTreeWithTheme />);

		const input = container.querySelector('input');

		fireEvent.change(input as HTMLInputElement, { target: { value: 'ta' } });
		expect(screen.getByTestId('epo-data-tree-filter')).toMatchSnapshot();
		expect(screen.getByText('Table title')).toBeInTheDocument();
		expect(screen.getByText('Cloud text')).toBeInTheDocument();
		expect(screen.getByText('Downloads text')).toBeInTheDocument();
		expect(screen.getByText('Desktop text')).toBeInTheDocument();
		expect(screen.getByText('Tag 4')).toBeInTheDocument();
	});

	test('should show header when given prop', () => {
		const DataTreeWithTheme = wrappedWithTheme(<DataTreeComponent testId={`${testId}-header`} header />);
		render(<DataTreeWithTheme />);
		expect(screen.getByTestId('epo-data-tree-header').getElementsByClassName('p-treetable-header')[0]).toBeInTheDocument();
	});

	test('should show footer when given prop', () => {
		const DataTreeWithTheme = wrappedWithTheme(<DataTreeComponent testId={`${testId}-footer`} footer />);
		render(<DataTreeWithTheme />);
		expect(screen.getByTestId('epo-data-tree-footer').getElementsByClassName('p-treetable-footer')[0]).toBeInTheDocument();
	});

	test('should be sortable', () => {
		const DataTreeWithTheme = wrappedWithTheme(<DataTreeComponent testId={`${testId}-sort`} />);
		render(<DataTreeWithTheme />);
		expect(screen.getByTestId('epo-data-tree-sort').getElementsByClassName('p-sortable-column')[0]).toBeInTheDocument();
	});

	test('should be filterable', () => {
		const DataTreeWithTheme = wrappedWithTheme(<DataTreeComponent testId={`${testId}-filter`} />);
		render(<DataTreeWithTheme />);
		expect(screen.getByTestId('epo-data-tree-filter').getElementsByClassName('p-filter-column')[0]).toBeInTheDocument();
	});

	test('should show paginator', () => {
		//how to put paginator on component? It's not rendering like this
		const DataTreeWithTheme = wrappedWithTheme(
			<DataTreeComponent
				alwaysShowPaginator
				paginator
				paginatorTemplate="Label"
				rowsPerPage={5}
				rootProps={{
					'testId': testId + '-paginator'
				}}
			/>);
		const { container } = render(<DataTreeWithTheme />);
		expect(container.getElementsByClassName('epo-paginator-30x')[0]).toBeInTheDocument();
	});

	test('should show paginator with GoToLabel template', () => {
		const DataTreeWithTheme = wrappedWithTheme(
			<DataTreeComponent paginator alwaysShowPaginator paginatorTemplate="Label"
				rootProps={{
					'testId': testId + '-paginator'
				}}
			/>);
		const { container } = render(<DataTreeWithTheme />);
		expect(container.getElementsByClassName('p-paginator-current')[0]).toBeInTheDocument();
	});

	xtest('should show only number of rows defined', () => {
		const DataTreeWithTheme = wrappedWithTheme(
			<DataTreeComponent paginator alwaysShowPaginator paginatorTemplate="Label" rowsPerPage={5} />);
		const { container } = render(<DataTreeWithTheme />);

		var rows = container.querySelectorAll('tr[tab-index="0"] > *');
		expect(rows).toHaveLength(5);
		//the hidden ones are counting too. Should I have screen text as test basis?
	});

	test('should have stripped class', () => {
		const DataTreeWithTheme = wrappedWithTheme(
			<DataTreeComponent stripped />);
		const { container } = render(<DataTreeWithTheme />);
		expect(container.getElementsByClassName('p-treetable-striped')[0]).toBeInTheDocument();
	});
});
