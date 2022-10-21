import React from 'react';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { act } from 'react-dom/test-utils';
import userEvent from '@testing-library/user-event';
import ReactTestUtils from 'react-dom/test-utils';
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
			rowsPerPage={props.rowsPerPage}
			paginatorTemplate="Label"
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

	test('should have stripped class', () => {
		const DataTreeWithTheme = wrappedWithTheme(
			<DataTreeComponent stripped />);
		const { container } = render(<DataTreeWithTheme />);
		expect(container.getElementsByClassName('p-treetable-striped')[0]).toBeInTheDocument();
	});

	test('should show paginator with Label template', () => {
		const DataTreeWithTheme = wrappedWithTheme(
			<DataTreeComponent alwaysShowPaginator paginator paginatorTemplate="Label"
				rowsPerPage={5}
				rootProps={{
					'testId': testId + '-paginator'
				}}
			/>);
		const { container } = render(<DataTreeWithTheme />);
		expect(container.getElementsByClassName('epo-paginator-30x')[0]).toBeInTheDocument();
		expect(container.getElementsByClassName('p-paginator-current')[0]).toBeInTheDocument();
	});

	test('should show only number of rows defined', () => {
		const DataTreeWithTheme = wrappedWithTheme(
			<DataTreeComponent paginator alwaysShowPaginator paginatorTemplate="Label" rowsPerPage={5} />);
		const { container } = render(<DataTreeWithTheme />);
		var numberOfRows = container.querySelectorAll('tr').length - 2; // subtract header and placeholder rows
		expect(numberOfRows).toEqual(4);
	});

	test('should change page number when next page icon button is clicked', async () => {
		const DataTreeWithTheme = wrappedWithTheme(
			<DataTreeComponent
				paginator
				paginatorTemplate="Label"
				rowsPerPage={2}
				rootProps={{
					'testId': testId + '-paginator'
				}}
			/>);
		render(<DataTreeWithTheme />);

		await act(async () => {
			fireEvent.click(await screen.findByLabelText('Next'));
		})
		expect(await screen.findByText('2 of 2', { selector: "span[class='p-paginator-current']" })).toBeInTheDocument();
	});

	xtest('should go to page 1 when invalid page number input on GoTo template', async () => {
		const DataTreeWithTheme = wrappedWithTheme(
			<DataTreeComponent paginator alwaysShowPaginator paginatorTemplate="GoToLabel"
				rowsPerPage={2}
				rootProps={{
					'testId': testId + '-paginator'
				}}
			/>);
		const { container } = render(<DataTreeWithTheme />);
		expect(container.querySelector('input[inputmode="text"]')).toBeInTheDocument();

		const inputPage = document.querySelector('div[data-baseweb="base-input"] input[inputmode="text"]');
		userEvent.type(inputPage!, "-1"); // '!' tells code that we are absolutely sure the component won't be null

		// Changing the value of an input field and then pressing ENTER.
		// https://reactjs.org/docs/test-utils.html#simulate
		// // <input ref={(node) => this.textInput = node} />
		//const node = this.textInput;
		// inputPage.value = '-1';
		// ReactTestUtils.Simulate.change(inputPage);
		// ReactTestUtils.Simulate.keyDown(node, {key: "Enter", keyCode: 13, which: 13});

		//verified that it does not require enter, it is dynamically changed

		//expect(screen.getByRole('input', { name: 'the-inputs-id' }).value).toBe('test'); //https://stackoverflow.com/questions/62473970/best-way-to-test-input-value-in-dom-testing-library-or-react-testing-library
		await expect(await container.querySelector('div[data-baseweb="base-input"] input[inputmode="text"]')).toHaveValue("1");
	});
});
