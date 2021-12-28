import React from 'react';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { render, cleanup, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { Paginator } from '..';

describe('Paginator component', () => {
	const onCustomPageChange = jest.fn();
	const setCurrentPage = jest.fn();
	const setCustomFirst = jest.fn();

	const PaginatorWithThemeDefault = wrappedWithTheme(
		<Paginator
			paginatorTemplate="Label"
			first={0}
			page={0}
			rows={0}
			totalRecords={120}
			setCurrentPage={setCurrentPage}
			setCustomFirst={setCustomFirst}
			onPageChange={onCustomPageChange}
		/>,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('has no a11y errors', async () => {
		const { container } = render(<PaginatorWithThemeDefault />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('should display the Paginator with the Label template', () => {
		const { container } = render(<PaginatorWithThemeDefault />);
		const paginatorParent = container.firstChild;
		const paginator = paginatorParent?.firstChild;

		expect(container).toBeInTheDocument();
		expect(paginatorParent).toBeInTheDocument();
		expect(paginatorParent).not.toHaveClass();
		expect(paginator).toHaveClass('epo-paginator-20x');
	});

	test('should display the Paginator with the LabelBorder template', () => {
		const EPOPaginator = wrappedWithTheme(
			<Paginator
				paginatorTemplate="LabelBorder"
				first={0}
				page={0}
				rows={0}
				totalRecords={120}
				setCurrentPage={setCurrentPage}
				setCustomFirst={setCustomFirst}
				onPageChange={onCustomPageChange}
			/>,
		);
		const { container } = render(<EPOPaginator />);
		const paginatorParent = container.firstChild;
		const paginator = paginatorParent?.firstChild;

		expect(container).toBeInTheDocument();
		expect(paginatorParent).toBeInTheDocument();
		expect(paginatorParent).not.toHaveClass();
		expect(paginator).toHaveClass('epo-paginator-20x');
	});

	test('should display the Paginator with the GoTo template', () => {
		const EPOPaginator = wrappedWithTheme(
			<Paginator
				paginatorTemplate="GoTo"
				first={0}
				page={0}
				rows={0}
				totalRecords={120}
				setCurrentPage={setCurrentPage}
				setCustomFirst={setCustomFirst}
				onPageChange={onCustomPageChange}
			/>,
		);
		const { container } = render(<EPOPaginator />);
		const paginatorParent = container.firstChild;
		const paginator = paginatorParent?.firstChild;

		expect(container).toBeInTheDocument();
		expect(paginatorParent).toBeInTheDocument();
		expect(paginatorParent).not.toHaveClass();
		expect(paginator).toHaveClass('epo-paginator-20x');
	});

	test('should display the Paginator with the GoToBorder template', () => {
		const EPOPaginator = wrappedWithTheme(
			<Paginator
				paginatorTemplate="GoToBorder"
				first={0}
				page={0}
				rows={0}
				totalRecords={120}
				setCurrentPage={setCurrentPage}
				setCustomFirst={setCustomFirst}
				onPageChange={onCustomPageChange}
			/>,
		);
		const { container } = render(<EPOPaginator />);
		const paginatorParent = container.firstChild;
		const paginator = paginatorParent?.firstChild;

		expect(container).toBeInTheDocument();
		expect(paginatorParent).toBeInTheDocument();
		expect(paginatorParent).not.toHaveClass();
		expect(paginator).toHaveClass('epo-paginator-20x');
	});

	test('should display the Paginator with the GoToLabel template', () => {
		const EPOPaginator = wrappedWithTheme(
			<Paginator
				paginatorTemplate="GoToLabel"
				first={0}
				page={0}
				rows={0}
				totalRecords={120}
				setCurrentPage={setCurrentPage}
				setCustomFirst={setCustomFirst}
				onPageChange={onCustomPageChange}
			/>,
		);
		const { container } = render(<EPOPaginator />);
		const paginatorParent = container.firstChild;
		const paginator = paginatorParent?.firstChild;

		expect(container).toBeInTheDocument();
		expect(paginatorParent).toBeInTheDocument();
		expect(paginatorParent).not.toHaveClass();
		expect(paginator).toHaveClass('epo-paginator-20x');
	});

	test('should display the Paginator with the GoToLabelBorder template', () => {
		const EPOPaginator = wrappedWithTheme(
			<Paginator
				paginatorTemplate="GoToLabelBorder"
				first={0}
				page={0}
				rows={0}
				totalRecords={120}
				setCurrentPage={setCurrentPage}
				setCustomFirst={setCustomFirst}
				onPageChange={onCustomPageChange}
			/>,
		);
		const { container } = render(<EPOPaginator />);
		const paginatorParent = container.firstChild;
		const paginator = paginatorParent?.firstChild;

		expect(container).toBeInTheDocument();
		expect(paginatorParent).toBeInTheDocument();
		expect(paginatorParent).not.toHaveClass();
		expect(paginator).toHaveClass('epo-paginator-20x');
	});

	test('should display the Paginator with the ButtonsItemsGoTo template', () => {
		const EPOPaginator = wrappedWithTheme(
			<Paginator
				paginatorTemplate="ButtonsItemsGoTo"
				first={0}
				page={0}
				rows={0}
				totalRecords={120}
				setCurrentPage={setCurrentPage}
				setCustomFirst={setCustomFirst}
				onPageChange={onCustomPageChange}
			/>,
		);
		const { container } = render(<EPOPaginator />);
		const paginatorParent = container.firstChild;
		const paginator = paginatorParent?.firstChild;

		expect(container).toBeInTheDocument();
		expect(paginatorParent).toBeInTheDocument();
		expect(paginatorParent).not.toHaveClass();
		expect(paginator).toHaveClass('epo-paginator-20x');
	});

	test('should display the Paginator with the ButtonsItemsGoToBorder template', () => {
		const EPOPaginator = wrappedWithTheme(
			<Paginator
				paginatorTemplate="ButtonsItemsGoToBorder"
				first={0}
				page={0}
				rows={0}
				totalRecords={120}
				setCurrentPage={setCurrentPage}
				setCustomFirst={setCustomFirst}
				onPageChange={onCustomPageChange}
			/>,
		);
		const { container } = render(<EPOPaginator />);
		const paginatorParent = container.firstChild;
		const paginator = paginatorParent?.firstChild;

		expect(container).toBeInTheDocument();
		expect(paginatorParent).toBeInTheDocument();
		expect(paginatorParent).not.toHaveClass();
		expect(paginator).toHaveClass('epo-paginator-20x');
	});

	test('should display the Paginator with the ItemsLabel template', () => {
		const EPOPaginator = wrappedWithTheme(
			<Paginator
				paginatorTemplate="ItemsLabel"
				first={0}
				page={0}
				rows={0}
				totalRecords={120}
				setCurrentPage={setCurrentPage}
				setCustomFirst={setCustomFirst}
				onPageChange={onCustomPageChange}
			/>,
		);
		const { container } = render(<EPOPaginator />);
		const paginatorParent = container.firstChild;
		const paginator = paginatorParent?.firstChild;

		expect(container).toBeInTheDocument();
		expect(paginatorParent).toBeInTheDocument();
		expect(paginatorParent).not.toHaveClass();
		expect(paginator).toHaveClass('epo-paginator-20x');
	});

	test('should display the Paginator with the ItemsLabelBorder template', () => {
		const EPOPaginator = wrappedWithTheme(
			<Paginator
				paginatorTemplate="ItemsLabelBorder"
				first={0}
				page={0}
				rows={0}
				totalRecords={120}
				setCurrentPage={setCurrentPage}
				setCustomFirst={setCustomFirst}
				onPageChange={onCustomPageChange}
			/>,
		);
		const { container } = render(<EPOPaginator />);
		const paginatorParent = container.firstChild;
		const paginator = paginatorParent?.firstChild;

		expect(container).toBeInTheDocument();
		expect(paginatorParent).toBeInTheDocument();
		expect(paginatorParent).not.toHaveClass();
		expect(paginator).toHaveClass('epo-paginator-20x');
	});

	test('is rendered with base icons', () => {
		const EPOPaginator = wrappedWithTheme(
			<Paginator
				paginatorTemplate="Label"
				first={0}
				page={1}
				rows={0}
				totalRecords={120}
				setCurrentPage={setCurrentPage}
				setCustomFirst={setCustomFirst}
				onPageChange={onCustomPageChange}
			/>,
		);
		const { container } = render(<EPOPaginator />);

		expect(container.querySelector('.icon-first_page')).toBeInTheDocument();
		expect(container.querySelector('.icon-navigate_before')).toBeInTheDocument();
		expect(container.querySelector('.icon-navigate_next')).toBeInTheDocument();
		expect(container.querySelector('.icon-last_page')).toBeInTheDocument();
	});
});
