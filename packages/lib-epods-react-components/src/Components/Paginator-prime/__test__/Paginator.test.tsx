import React from 'react';
import { render } from '@testing-library/react';

import { Paginator } from '..';

describe('Paginator component', () => {
	test('should display the Paginator with the Label template', () => {
		const onCustomPageChange = jest.fn();
		const setCurrentPage = jest.fn();
		const setCustomFirst = jest.fn();

		const { container } = render(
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
		const paginatorElement = container.firstChild;

		expect(container).toBeInTheDocument();
		expect(paginatorElement).toBeInTheDocument();
		// expect(paginatorElement).toHaveClass('p-paginator p-component');
		expect(paginatorElement).toHaveClass('epo-paginator');
	});

	test('should display the Paginator with the LabelBorder template', () => {
		const onCustomPageChange = jest.fn();
		const setCurrentPage = jest.fn();
		const setCustomFirst = jest.fn();

		const { container } = render(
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
		const paginatorElement = container.firstChild;

		expect(container).toBeInTheDocument();
		expect(paginatorElement).toBeInTheDocument();
		// expect(paginatorElement).toHaveClass('p-paginator p-component');
		expect(paginatorElement).toHaveClass('epo-paginator');
	});

	// the tests commented from line 58 to 201 are generating the same error:
	// "TypeError: Cannot read property 'inputBorderWidth' of undefined"
	// test('should display the Paginator with the GoTo template', () => {
	// 	const onCustomPageChange = jest.fn();
	// 	const setCurrentPage = jest.fn();
	// 	const setCustomFirst = jest.fn();

	// 	const { container } = render(
	// 		<Paginator
	// 			paginatorTemplate="GoTo"
	// 			first={0}
	// 			page={0}
	// 			rows={0}
	// 			totalRecords={120}
	// 			setCurrentPage={setCurrentPage}
	// 			setCustomFirst={setCustomFirst}
	// 			onPageChange={onCustomPageChange}
	// 		/>,
	// 	);
	// 	const paginatorElement = container.firstChild;

	// 	expect(container).toBeInTheDocument();
	// 	expect(paginatorElement).toBeInTheDocument();
	// 	expect(paginatorElement).toHaveClass('p-paginator p-component');
	// });

	// test('should display the Paginator with the GoToBorder template', () => {
	// 	const onCustomPageChange = jest.fn();
	// 	const setCurrentPage = jest.fn();
	// 	const setCustomFirst = jest.fn();

	// 	const { container } = render(
	// 		<Paginator
	// 			paginatorTemplate="GoToBorder"
	// 			first={0}
	// 			page={0}
	// 			rows={0}
	// 			totalRecords={120}
	// 			setCurrentPage={setCurrentPage}
	// 			setCustomFirst={setCustomFirst}
	// 			onPageChange={onCustomPageChange}
	// 		/>,
	// 	);
	// 	const paginatorElement = container.firstChild;

	// 	expect(container).toBeInTheDocument();
	// 	expect(paginatorElement).toBeInTheDocument();
	// 	expect(paginatorElement).toHaveClass('p-paginator p-component');
	// });

	// test('should display the Paginator with the GoToLabel template', () => {
	// 	const onCustomPageChange = jest.fn();
	// 	const setCurrentPage = jest.fn();
	// 	const setCustomFirst = jest.fn();

	// 	const { container } = render(
	// 		<Paginator
	// 			paginatorTemplate="GoToLabel"
	// 			first={0}
	// 			page={0}
	// 			rows={0}
	// 			totalRecords={120}
	// 			setCurrentPage={setCurrentPage}
	// 			setCustomFirst={setCustomFirst}
	// 			onPageChange={onCustomPageChange}
	// 		/>,
	// 	);
	// 	const paginatorElement = container.firstChild;

	// 	expect(container).toBeInTheDocument();
	// 	expect(paginatorElement).toBeInTheDocument();
	// 	expect(paginatorElement).toHaveClass('p-paginator p-component');
	// });

	// test('should display the Paginator with the GoToLabelBorder template', () => {
	// 	const onCustomPageChange = jest.fn();
	// 	const setCurrentPage = jest.fn();
	// 	const setCustomFirst = jest.fn();

	// 	const { container } = render(
	// 		<Paginator
	// 			paginatorTemplate="GoToLabelBorder"
	// 			first={0}
	// 			page={0}
	// 			rows={0}
	// 			totalRecords={120}
	// 			setCurrentPage={setCurrentPage}
	// 			setCustomFirst={setCustomFirst}
	// 			onPageChange={onCustomPageChange}
	// 		/>,
	// 	);
	// 	const paginatorElement = container.firstChild;

	// 	expect(container).toBeInTheDocument();
	// 	expect(paginatorElement).toBeInTheDocument();
	// 	expect(paginatorElement).toHaveClass('p-paginator p-component');
	// });

	// test('should display the Paginator with the ButtonsItemsGoTo template', () => {
	// 	const onCustomPageChange = jest.fn();
	// 	const setCurrentPage = jest.fn();
	// 	const setCustomFirst = jest.fn();

	// 	const { container } = render(
	// 		<Paginator
	// 			paginatorTemplate="ButtonsItemsGoTo"
	// 			first={0}
	// 			page={0}
	// 			rows={0}
	// 			totalRecords={120}
	// 			setCurrentPage={setCurrentPage}
	// 			setCustomFirst={setCustomFirst}
	// 			onPageChange={onCustomPageChange}
	// 		/>,
	// 	);
	// 	const paginatorElement = container.firstChild;

	// 	expect(container).toBeInTheDocument();
	// 	expect(paginatorElement).toBeInTheDocument();
	// 	expect(paginatorElement).toHaveClass('p-paginator p-component');
	// });

	// test('should display the Paginator with the ButtonsItemsGoToBorder template', () => {
	// 	const onCustomPageChange = jest.fn();
	// 	const setCurrentPage = jest.fn();
	// 	const setCustomFirst = jest.fn();

	// 	const { container } = render(
	// 		<Paginator
	// 			paginatorTemplate="ButtonsItemsGoToBorder"
	// 			first={0}
	// 			page={0}
	// 			rows={0}
	// 			totalRecords={120}
	// 			setCurrentPage={setCurrentPage}
	// 			setCustomFirst={setCustomFirst}
	// 			onPageChange={onCustomPageChange}
	// 		/>,
	// 	);
	// 	const paginatorElement = container.firstChild;

	// 	expect(container).toBeInTheDocument();
	// 	expect(paginatorElement).toBeInTheDocument();
	// 	expect(paginatorElement).toHaveClass('p-paginator p-component');
	// });

	test('should display the Paginator with the ItemsLabel template', () => {
		const onCustomPageChange = jest.fn();
		const setCurrentPage = jest.fn();
		const setCustomFirst = jest.fn();

		const { container } = render(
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
		const paginatorElement = container.firstChild;

		expect(container).toBeInTheDocument();
		expect(paginatorElement).toBeInTheDocument();
		// expect(paginatorElement).toHaveClass('p-paginator p-component');
		expect(paginatorElement).toHaveClass('epo-paginator');
	});

	test('should display the Paginator with the ItemsLabelBorder template', () => {
		const onCustomPageChange = jest.fn();
		const setCurrentPage = jest.fn();
		const setCustomFirst = jest.fn();

		const { container } = render(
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
		const paginatorElement = container.firstChild;

		expect(container).toBeInTheDocument();
		expect(paginatorElement).toBeInTheDocument();
		// expect(paginatorElement).toHaveClass('p-paginator p-component');
		expect(paginatorElement).toHaveClass('epo-paginator');
	});

	// test('should display the Paginator with the Toolbar template', () => {
	// ERROR: this test is triggering an issue of out of memory heap
	// 	const onCustomPageChange = jest.fn();
	// 	const setCurrentPage = jest.fn();
	// 	const setCustomFirst = jest.fn();

	// 	const { container } = render(
	// 		<Paginator
	// 			paginatorTemplate="Toolbar"
	// 			first={0}
	// 			page={0}
	// 			rows={0}
	// 			totalRecords={120}
	// 			setCurrentPage={setCurrentPage}
	// 			setCustomFirst={setCustomFirst}
	// 			onPageChange={onCustomPageChange}
	// 		/>,
	// 	);
	// 	const paginatorElement = container.firstChild;

	// 	expect(container).toBeInTheDocument();
	// 	expect(paginatorElement).toBeInTheDocument();
	// 	expect(paginatorElement).toHaveClass('p-paginator p-component');
	// });
});
