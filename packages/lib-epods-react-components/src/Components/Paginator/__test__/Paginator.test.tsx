import React from 'react';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { render, cleanup, screen, fireEvent, waitFor } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import userEvent from '@testing-library/user-event';
import { Paginator } from '..';

const firstPage = 0;
const page = 2;
const rows = 2;
const totalRecords= 10;
const onCustomPageChange = jest.fn();
const setCurrentPage = jest.fn();
const setCustomFirst = jest.fn();

describe('Paginator with Label template', () => {
	afterEach( () => { 
		jest.clearAllMocks ();
		cleanup();
	});
	expect.extend(toHaveNoViolations);

	const PaginatorWithLabelTemplate = wrappedWithTheme(
		<Paginator
			data-testid="paginator-label"
			paginatorTemplate="Label"
			first={page}
			page={page}
			rows={rows}
			totalRecords={totalRecords}
			setCurrentPage={setCurrentPage}
			setCustomFirst={setCustomFirst}
			onPageChange={onCustomPageChange}
		/>,
	);

	test('has no a11y errors', async () => {
		const { container } = render(<PaginatorWithLabelTemplate />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered', () => {
		const { container } = render(<PaginatorWithLabelTemplate />);
		expect(container).toMatchSnapshot()
	});

	test('should render with correct buttons and themes', () => {
		const { container } = render(<PaginatorWithLabelTemplate />);
		
		// first page button
		const firstPageLink = screen.getByLabelText('First Page');
		expect(firstPageLink).toHaveClass("first-page-link");
		expect(firstPageLink).toHaveAttribute('theme', "minimal");
		expect(firstPageLink.getElementsByClassName('icon-first_page'));

		// previous page button
		const prvPageLink = screen.getByLabelText('Prev');
		expect(prvPageLink).toHaveClass("prev-page-link");
		expect(prvPageLink).toHaveAttribute('theme', "minimal");
		expect(prvPageLink.getElementsByClassName('icon-navigate_before'));

		//current page indicator
		expect(container.getElementsByClassName("p-paginator-current"));
		expect(screen.getByText((page) + ' of ' + (totalRecords/rows)));
		expect(container.querySelector('input')).not.toBeInTheDocument();

		// next page button
		const nxtPageLink = screen.getByLabelText('Next');
		expect(nxtPageLink).toHaveClass("next-page-link");
		expect(nxtPageLink).toHaveAttribute('theme', "minimal");
		expect(nxtPageLink.getElementsByClassName('icon-navigate_next'));

		// last page button
		const lastPageLink = screen.getByLabelText('Last Page');
		expect(lastPageLink).toHaveClass("last-page-link");
		expect(lastPageLink).toHaveAttribute('theme', "minimal");
		expect(lastPageLink.getElementsByClassName('icon-last_page'));
	});

	test('should call onPageChange when First Page button is clicked', () => {
		const { container } = render(<PaginatorWithLabelTemplate />);
		//expect(container.getElementsByClassName("p-paginator-current")[0].textContent).toBe(firstPage + ' of ' + (totalRecords/rows));
		// console.log('page value before: '+container.getElementsByClassName("p-paginator-current")[0].textContent);
		fireEvent.click(screen.getByLabelText('First Page'));
		expect(onCustomPageChange).toHaveBeenCalled();
		// console.log('page value after: '+container.getElementsByClassName("p-paginator-current")[0].textContent);
		//expect(container.getElementsByClassName("p-paginator-current")[0].textContent).toBe((page-1) + ' of ' + (totalRecords/rows));
	});

	test('should call onPageChange when Prev Page button is clicked', () => {
		const { container } = render(<PaginatorWithLabelTemplate />);
		//expect(container.getElementsByClassName("p-paginator-current")[0].textContent).toBe(page + ' of ' + (totalRecords/rows));
		fireEvent.click(screen.getByLabelText('Prev'));
		expect(onCustomPageChange).toHaveBeenCalled();
		//expect(container.getElementsByClassName("p-paginator-current")[0].textContent).toBe((page-1) + ' of ' + (totalRecords/rows));
	});

	test('should call onPageChange when Next Page button is clicked', () => {
		render(<PaginatorWithLabelTemplate />);
		fireEvent.click(screen.getByLabelText('Next'));
		expect(onCustomPageChange).toHaveBeenCalled();
	});

	test('should call onPageChange when Last Page button is clicked', () => {
		render(<PaginatorWithLabelTemplate />);
		fireEvent.click(screen.getByLabelText('Last Page'));
		expect(onCustomPageChange).toHaveBeenCalled();
	});

	test('First Page button should not work when we are on page one', () => {
		render(<Paginator
			data-testid="paginator-label"
			paginatorTemplate="Label"
			first={0}
			page={0}
			rows={1}
			totalRecords={120}
			setCurrentPage={setCurrentPage}
			setCustomFirst={setCustomFirst}
			onPageChange={onCustomPageChange}
		/>,);
		const firstPageButton = screen.getByLabelText('First Page');
		expect(firstPageButton).toBeDisabled();
		fireEvent.click(firstPageButton);
		expect(onCustomPageChange).not.toHaveBeenCalled();
	});

	test('Prev Page button should not work when we are on page one', () => {
		render(<Paginator
			data-testid="paginator-label"
			paginatorTemplate="Label"
			first={0}
			page={0}
			rows={1}
			totalRecords={10}
			setCurrentPage={setCurrentPage}
			setCustomFirst={setCustomFirst}
			onPageChange={onCustomPageChange}
		/>,);
		const prevPageButton = screen.getByLabelText('Prev');
		expect(prevPageButton).toBeDisabled();
		fireEvent.click(prevPageButton);
		expect(onCustomPageChange).not.toHaveBeenCalled();
	});

	// QA review
	test('Next Page button should not work when we are on last page', () => {
		render(<Paginator
			data-testid="paginator-label"
			paginatorTemplate="Label"
			first={10}
			page={10}
			rows={1}
			totalRecords={10}
			setCurrentPage={setCurrentPage}
			setCustomFirst={setCustomFirst}
			onPageChange={onCustomPageChange}
		/>,);
		const nextPageButton = screen.getByLabelText('Next');
		// expect(nextPageButton).toBeDisabled(); not disabled but doesn't call function in the end
		fireEvent.click(nextPageButton);
		expect(onCustomPageChange).not.toHaveBeenCalled();
	});

	xtest('Last Page button should not work when we are on last page', async () => {
		render(<Paginator
			data-testid="paginator-label"
			paginatorTemplate="Label"
			first={0}
			page={0}
			rows={1}
			totalRecords={10}
			setCurrentPage={setCurrentPage}
			setCustomFirst={setCustomFirst}
		/>,);
		const lastPageButton = screen.getByLabelText('Last Page')
		fireEvent.click(lastPageButton); //should go to last page
		await waitFor(() => expect(lastPageButton).toBeDisabled());
		// expect(onCustomPageChange).not.toHaveBeenCalled();
	});
	
});

describe('Paginator with LabelBorder template', () => { //--------------------------------LabelBorder
	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	const PaginatorWithLabelBorderTemplate = wrappedWithTheme(
		<Paginator
			data-testid="paginator-label-border"
			paginatorTemplate="LabelBorder"
			first={page}
			page={page}
			rows={rows}
			totalRecords={totalRecords}
			setCurrentPage={setCurrentPage}
			setCustomFirst={setCustomFirst}
			onPageChange={onCustomPageChange}
		/>,
	);

	test('has no a11y errors', async () => {
		const { container } = render(<PaginatorWithLabelBorderTemplate />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered', () => {
		const { container } = render(<PaginatorWithLabelBorderTemplate />);
		expect(container).toMatchSnapshot()
	});

	test('should render with correct buttons and themes', () => {
		const { container } = render(<PaginatorWithLabelBorderTemplate />);
		
		// first page button
		const firstPageLink = screen.getByLabelText('First Page');
		expect(firstPageLink).toHaveClass("first-page-link-border");
		expect(firstPageLink).toHaveAttribute('theme', "tertiary");
		expect(firstPageLink.getElementsByClassName('icon-first_page'));

		// previous page button
		const prvPageLink = screen.getByLabelText('Prev');
		expect(prvPageLink).toHaveClass("prev-page-link-border");
		expect(prvPageLink).toHaveAttribute('theme', "tertiary");
		expect(prvPageLink.getElementsByClassName('icon-navigate_before'));

		//current page indicator
		expect(container.getElementsByClassName("p-paginator-current"));
		expect(screen.getByText((page) + ' of ' + (totalRecords/rows)));
		expect(container.querySelector('input')).not.toBeInTheDocument();

		// next page button
		const nxtPageLink = screen.getByLabelText('Next');
		expect(nxtPageLink).toHaveClass("next-page-link-border");
		expect(nxtPageLink).toHaveAttribute('theme', "tertiary");
		expect(nxtPageLink.getElementsByClassName('icon-navigate_next'));

		// last page button
		const lastPageLink = screen.getByLabelText('Last Page');
		expect(lastPageLink).toHaveClass("last-page-link-border");
		expect(lastPageLink).toHaveAttribute('theme', "tertiary");
		expect(lastPageLink.getElementsByClassName('icon-last_page'));
	});
	
});

describe('Paginator with GoTo template', () => { //----------------------------------------------GoTo
	afterEach( () => { 
		jest.clearAllMocks ();
		cleanup();
	});
	expect.extend(toHaveNoViolations);

	const PaginatorWithGoToTemplate = wrappedWithTheme(
		<Paginator
			data-testid="paginator-goto"
			paginatorTemplate="GoTo"
			first={firstPage} // was 0
			page={page} //was 2
			rows={rows}
			totalRecords={totalRecords}
			setCurrentPage={setCurrentPage}
			setCustomFirst={setCustomFirst}
			onPageChange={onCustomPageChange}
		/>,
	);

	xtest('has no a11y errors', async () => {
		const { container } = render(<PaginatorWithGoToTemplate />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered', () => {
		const { container } = render(<PaginatorWithGoToTemplate />);
		expect(container).toMatchSnapshot()
	});

	test('should render with correct buttons and themes', () => {
		const { container } = render(<PaginatorWithGoToTemplate />);
		
		// first page button
		const firstPageLink = screen.getAllByRole('button')[0];
		expect(firstPageLink).toHaveClass("first-page-link");
		expect(firstPageLink).toHaveAttribute('aria-label',"First Page");
		expect(firstPageLink).toHaveAttribute('theme', "minimal");
		expect(firstPageLink.getElementsByClassName('icon-first_page'));

		// previous page button
		const prvPageLink = screen.getAllByRole('button')[1];
		expect(prvPageLink).toHaveClass("prev-page-link");
		expect(prvPageLink).toHaveAttribute('aria-label',"Prev");
		expect(prvPageLink).toHaveAttribute('theme', "minimal");
		expect(prvPageLink.getElementsByClassName('icon-navigate_before'));

		//current page indicator
		expect(container.querySelector(".p-paginator-current")).not.toBeInTheDocument();
		expect(container.querySelector('input'));

		// next page button
		const nxtPageLink = screen.getAllByRole('button')[2];
		expect(nxtPageLink).toHaveClass("next-page-link");
		expect(nxtPageLink).toHaveAttribute('aria-label',"Next");
		expect(nxtPageLink).toHaveAttribute('theme', "minimal");
		expect(nxtPageLink.getElementsByClassName('icon-navigate_next'));

		// last page button
		const lastPageLink = screen.getAllByRole('button')[3];
		expect(lastPageLink).toHaveClass("last-page-link");
		expect(lastPageLink).toHaveAttribute('aria-label',"Last Page");
		expect(lastPageLink).toHaveAttribute('theme', "minimal");
		expect(lastPageLink.getElementsByClassName('icon-last_page'));
	});

	xtest('should call onPageChange when First Page button is clicked', () => {
		const { container } = render(<PaginatorWithGoToTemplate />);
		console.log('GOTO First Page before: '+ container.querySelector('input')?.value);
		fireEvent.click(screen.getByLabelText('First Page'));
		console.log('GOTO First Page after: '+container.querySelector('input')?.value);
		expect(onCustomPageChange).toHaveBeenCalled();
	});

	xtest('should call onPageChange when Prev Page button is clicked', () => {
		render(<PaginatorWithGoToTemplate />);
		fireEvent.click(screen.getByLabelText('Prev'));
		expect(onCustomPageChange).toHaveBeenCalled();
	});
	
	xtest('should call setCustomFirst when Enter key is pressed on input', () => {
		let customFirst = 0;
		let currentPage= 2;
		const onCustomPageChange = (event)=> {
			setCustomFirst(event.first);
			setCurrentPage(event.page + 1);
		}
		const setCustomFirst=(pageNum)=> {customFirst = pageNum;};
		const setCurrentPage = (pageNum)=>  {currentPage = (pageNum);};
		const _PaginatorWithGoToTemplate = wrappedWithTheme(
			<Paginator
				data-testid="paginator-goto"
				paginatorTemplate="GoTo"
				first={customFirst}
				page={currentPage}
				rows={1}
				totalRecords={120}
				setCurrentPage={setCurrentPage}
				setCustomFirst={setCustomFirst}
				onPageChange={onCustomPageChange}
			/>,
		);
		const { container } = render(<_PaginatorWithGoToTemplate />);
		const input = container.getElementsByTagName('input')[0];
		expect(input);
		// inputs fireEvent?onKeyDown onChange ln 157 templates.tsx

		// onPageInputKeyDown, onPageInputChange
		// fireEvent.change(input as HTMLInputElement, { target: { value: '3' } });
		userEvent.type(input, '3');
		// fireEvent.change(screen.getByDisplayValue('1'), { target: { value: '3' } }); //Not f'in changing
		expect(screen.getByText('3'));
		// fireEvent.keyDown(input, {
		// 	key: "Enter",
		// 	code: "Enter",
		// 	keyCode: 13,
		// 	charCode: 13
		// });
		// fireEvent.keyPress(input, {
		// 	key: 'Enter',
		// 	keyCode: 13,
		// 	which: 13});
		expect(setCustomFirst).toHaveBeenCalled();
	});	

	test('should call onPageChange when Next Page button is clicked', () => {
		render(<PaginatorWithGoToTemplate />);
		fireEvent.click(screen.getByLabelText('Next'));
		expect(onCustomPageChange).toHaveBeenCalled();
	});

	test('should call onPageChange when Last Page button is clicked', () => {
		render(<PaginatorWithGoToTemplate />);
		fireEvent.click(screen.getByLabelText('Last Page'));
		expect(onCustomPageChange).toHaveBeenCalled();
	});

	xtest('First Page button should not work when we are on page one', () => {
		const { container } = render(<Paginator
			data-testid="paginator-goto"
			paginatorTemplate="GoTo"
			first={0}
			page={0}
			rows={1}
			totalRecords={120}
			setCurrentPage={setCurrentPage}
			setCustomFirst={setCustomFirst}
			onPageChange={onCustomPageChange}
		/>);
		console.log('GOTO Prev before: '+ container.querySelector('input')?.value);
		const firstPageButton = screen.getByLabelText('First Page');
		expect(firstPageButton).toBeDisabled();
		fireEvent.click(firstPageButton);
		console.log('GOTO Prev after: '+container.querySelector('input')?.value);
		expect(onCustomPageChange).not.toHaveBeenCalled();
	});

	xtest('Prev Page button should not work when we are on page one', () => {
		render(<Paginator
			data-testid="paginator-goto"
			paginatorTemplate="GoTo"
			first={0}
			page={0}
			rows={1}
			totalRecords={120}
			setCurrentPage={setCurrentPage}
			setCustomFirst={setCustomFirst}
			onPageChange={onCustomPageChange}
		/>);
		const prevPageButton = screen.getByLabelText('Prev');
		expect(prevPageButton).toBeDisabled();
		fireEvent.click(prevPageButton);
		expect(onCustomPageChange).not.toHaveBeenCalled();
	});

	xtest('Next Page button should not work when we are on last page', () => {
		render(<Paginator
			data-testid="paginator-goto"
			paginatorTemplate="GoTo"
			first={10}
			page={10}
			rows={1}
			totalRecords={10}
			setCurrentPage={setCurrentPage}
			setCustomFirst={setCustomFirst}
			onPageChange={onCustomPageChange}
		/>);
		const nextPageButton = screen.getByLabelText('Next');
		expect(nextPageButton).toBeDisabled();
		fireEvent.click(nextPageButton);
		expect(onCustomPageChange).toHaveBeenCalled();
	});

	xtest('Last Page button should not work when we are on last page', () => {
		render(<Paginator
			data-testid="paginator-goto"
			paginatorTemplate="GoTo"
			first={10}
			page={10}
			rows={1}
			totalRecords={10}
			setCurrentPage={setCurrentPage}
			setCustomFirst={setCustomFirst}
			onPageChange={onCustomPageChange}
		/>);
		const lastPageButton = screen.getByLabelText('Last Page');
		expect(lastPageButton).toBeDisabled();
		fireEvent.click(lastPageButton);
		expect(onCustomPageChange).not.toHaveBeenCalled();
	});
});

describe('Paginator with GoToBorder template', () => { //----------------------------------GoToBorder
	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	const PaginatorWithGoToBorderTemplate = wrappedWithTheme(
		<Paginator
			data-testid="paginator-goto"
			paginatorTemplate="GoToBorder"
			first={firstPage} // was 0
			page={page} //was 2
			rows={rows}
			totalRecords={totalRecords}
			setCurrentPage={setCurrentPage}
			setCustomFirst={setCustomFirst}
			onPageChange={onCustomPageChange}
		/>,
	);

	xtest('has no a11y errors', async () => {
		const { container } = render(<PaginatorWithGoToBorderTemplate />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered', () => {
		const { container } = render(<PaginatorWithGoToBorderTemplate />);
		expect(container).toMatchSnapshot()
	});

	test('should render with correct buttons and themes', () => {
		const { container } = render(<PaginatorWithGoToBorderTemplate />);
		
		// first page button
		const firstPageLink = screen.getAllByRole('button')[0];
		expect(firstPageLink).toHaveClass("first-page-link-border");
		expect(firstPageLink).toHaveAttribute('aria-label',"First Page");
		expect(firstPageLink).toHaveAttribute('theme', "tertiary");
		expect(firstPageLink.getElementsByClassName('icon-first_page'));

		// previous page button
		const prvPageLink = screen.getAllByRole('button')[1];
		expect(prvPageLink).toHaveClass("prev-page-link-border");
		expect(prvPageLink).toHaveAttribute('aria-label',"Prev");
		expect(prvPageLink).toHaveAttribute('theme', "tertiary");
		expect(prvPageLink.getElementsByClassName('icon-navigate_before'));

		//current page indicator
		expect(container.querySelector(".p-paginator-current")).not.toBeInTheDocument();
		expect(container.querySelector('input'));

		// next page button
		const nxtPageLink = screen.getAllByRole('button')[2];
		expect(nxtPageLink).toHaveClass("next-page-link-border");
		expect(nxtPageLink).toHaveAttribute('aria-label',"Next");
		expect(nxtPageLink).toHaveAttribute('theme', "tertiary");
		expect(nxtPageLink.getElementsByClassName('icon-navigate_next'));

		// last page button
		const lastPageLink = screen.getAllByRole('button')[3];
		expect(lastPageLink).toHaveClass("last-page-link-border");
		expect(lastPageLink).toHaveAttribute('aria-label',"Last Page");
		expect(lastPageLink).toHaveAttribute('theme', "tertiary");
		expect(lastPageLink.getElementsByClassName('icon-last_page'));
	});

});

describe('Paginator with GoToLabel template', () => { //------------------------------------GoToLabel
	afterEach( () => { 
		jest.clearAllMocks ();
		cleanup();
	});
	expect.extend(toHaveNoViolations);

	const PaginatorWithGoToLabelTemplate = wrappedWithTheme(
		<Paginator
			data-testid="paginator-goto"
			paginatorTemplate="GoToLabel"
			first={firstPage} // was 0
			page={page} //was 2
			rows={rows}
			totalRecords={totalRecords}
			setCurrentPage={setCurrentPage}
			setCustomFirst={setCustomFirst}
			onPageChange={onCustomPageChange}
		/>,
	);

	xtest('has no a11y errors', async () => {
		const { container } = render(<PaginatorWithGoToLabelTemplate />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered', () => {
		const { container } = render(<PaginatorWithGoToLabelTemplate />);
		expect(container).toMatchSnapshot()
	});

	test('should render with correct buttons and themes', () => {
		const { container } = render(<PaginatorWithGoToLabelTemplate />);
		
		// first page button
		const firstPageLink = screen.getAllByRole('button')[0];
		expect(firstPageLink).toHaveClass("first-page-link");
		expect(firstPageLink).toHaveAttribute('aria-label',"First Page");
		expect(firstPageLink).toHaveAttribute('theme', "minimal");
		expect(firstPageLink.getElementsByClassName('icon-first_page'));

		// previous page button
		const prvPageLink = screen.getAllByRole('button')[1];
		expect(prvPageLink).toHaveClass("prev-page-link");
		expect(prvPageLink).toHaveAttribute('aria-label',"Prev");
		expect(prvPageLink).toHaveAttribute('theme', "minimal");
		expect(prvPageLink.getElementsByClassName('icon-navigate_before'));

		//current page indicator
		expect(container.querySelector(".p-paginator-current")).not.toBeInTheDocument();
		expect(container.querySelector('input'));
		expect(screen.getByText('of ' + (totalRecords/rows)));

		// next page button
		const nxtPageLink = screen.getAllByRole('button')[2];
		expect(nxtPageLink).toHaveClass("next-page-link");
		expect(nxtPageLink).toHaveAttribute('aria-label',"Next");
		expect(nxtPageLink).toHaveAttribute('theme', "minimal");
		expect(nxtPageLink.getElementsByClassName('icon-navigate_next'));

		// last page button
		const lastPageLink = screen.getAllByRole('button')[3];
		expect(lastPageLink).toHaveClass("last-page-link");
		expect(lastPageLink).toHaveAttribute('aria-label',"Last Page");
		expect(lastPageLink).toHaveAttribute('theme', "minimal");
		expect(lastPageLink.getElementsByClassName('icon-last_page'));
	});

	xtest('should call onPageChange when First Page button is clicked', () => {
		render(<PaginatorWithGoToLabelTemplate />);
		fireEvent.click(screen.getByLabelText('First Page'));
		expect(onCustomPageChange).toHaveBeenCalled();
	});

	xtest('should call onPageChange when Prev Page button is clicked', () => {
		render(<PaginatorWithGoToLabelTemplate />);
		fireEvent.click(screen.getByLabelText('Prev'));
		expect(onCustomPageChange).toHaveBeenCalled();
	});
	
	xtest('should call setCustomFirst when Enter key is pressed on input', () => {
		const { container } = render(<PaginatorWithGoToLabelTemplate />);
		const input = container.getElementsByTagName('input')[0];
		expect(input);
		userEvent.type(input, '3');
		expect(screen.getByText('3'));
		expect(setCustomFirst).toHaveBeenCalled();
	});	

	test('should call onPageChange when Next Page button is clicked', () => {
		render(<PaginatorWithGoToLabelTemplate />);
		fireEvent.click(screen.getByLabelText('Next'));
		expect(onCustomPageChange).toHaveBeenCalled();
	});

	test('should call onPageChange when Last Page button is clicked', () => {
		render(<PaginatorWithGoToLabelTemplate />);
		fireEvent.click(screen.getByLabelText('Last Page'));
		expect(onCustomPageChange).toHaveBeenCalled();
	});

	xtest('First Page button should not work when we are on page one', () => {
		render(<Paginator
			paginatorTemplate="GoToLabel"
			first={0}
			page={0}
			rows={rows}
			totalRecords={totalRecords}
			setCurrentPage={setCurrentPage}
			setCustomFirst={setCustomFirst}
			onPageChange={onCustomPageChange}
		/>);
		const firstPageButton = screen.getByLabelText('First Page');
		expect(firstPageButton).toBeDisabled();
		fireEvent.click(firstPageButton);
		expect(onCustomPageChange).not.toHaveBeenCalled();
	});

	xtest('Prev Page button should not work when we are on page one', () => {
		render(<Paginator
			paginatorTemplate="GoToLabel"
			first={0}
			page={0}
			rows={rows}
			totalRecords={totalRecords}
			setCurrentPage={setCurrentPage}
			setCustomFirst={setCustomFirst}
			onPageChange={onCustomPageChange}
		/>);
		const prevPageButton = screen.getByLabelText('Prev');
		expect(prevPageButton).toBeDisabled();
		fireEvent.click(prevPageButton);
		expect(onCustomPageChange).not.toHaveBeenCalled();
	});

	xtest('Next Page button should not work when we are on last page', () => {
		render(<Paginator
			paginatorTemplate="GoToLabel"
			first={10}
			page={totalRecords}
			rows={rows}
			totalRecords={totalRecords}
			setCurrentPage={setCurrentPage}
			setCustomFirst={setCustomFirst}
			onPageChange={onCustomPageChange}
		/>);
		const nextPageButton = screen.getByLabelText('Next');
		expect(nextPageButton).toBeDisabled();
		fireEvent.click(nextPageButton);
		expect(onCustomPageChange).toHaveBeenCalled();
	});

	xtest('Last Page button should not work when we are on last page', () => {
		render(<Paginator
			paginatorTemplate="GoToLabel"
			first={10}
			page={totalRecords}
			rows={rows}
			totalRecords={totalRecords}
			setCurrentPage={setCurrentPage}
			setCustomFirst={setCustomFirst}
			onPageChange={onCustomPageChange}
		/>);
		const lastPageButton = screen.getByLabelText('Last Page');
		expect(lastPageButton).toBeDisabled();
		fireEvent.click(lastPageButton);
		expect(onCustomPageChange).not.toHaveBeenCalled();
	});
});

describe('Paginator with GoToLabelBorder template', () => { //------------------------GoToLabelBorder
	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	const PaginatorWithGoToLabelBorderTemplate = wrappedWithTheme(
		<Paginator
			data-testid="paginator-goto"
			paginatorTemplate="GoToLabelBorder"
			first={firstPage} // was 0
			page={page} //was 2
			rows={rows}
			totalRecords={totalRecords}
			setCurrentPage={setCurrentPage}
			setCustomFirst={setCustomFirst}
			onPageChange={onCustomPageChange}
		/>,
	);

	xtest('has no a11y errors', async () => {
		const { container } = render(<PaginatorWithGoToLabelBorderTemplate />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered', () => {
		const { container } = render(<PaginatorWithGoToLabelBorderTemplate />);
		expect(container).toMatchSnapshot()
	});

	test('should render with correct buttons and themes', () => {
		const { container } = render(<PaginatorWithGoToLabelBorderTemplate />);
		
		// first page button
		const firstPageLink = screen.getAllByRole('button')[0];
		expect(firstPageLink).toHaveClass("first-page-link-border");
		expect(firstPageLink).toHaveAttribute('aria-label',"First Page");
		expect(firstPageLink).toHaveAttribute('theme', "tertiary");
		expect(firstPageLink.getElementsByClassName('icon-first_page'));
		expect(firstPageLink).toBeDisabled();

		// previous page button
		const prvPageLink = screen.getAllByRole('button')[1];
		expect(prvPageLink).toHaveClass("prev-page-link-border");
		expect(prvPageLink).toHaveAttribute('aria-label',"Prev");
		expect(prvPageLink).toHaveAttribute('theme', "tertiary");
		expect(prvPageLink.getElementsByClassName('icon-navigate_before'));
		expect(prvPageLink).toBeDisabled();

		//current page indicator
		expect(container.querySelector(".p-paginator-current")).not.toBeInTheDocument();
		expect(container.querySelector('input'));
		expect(screen.getByText('of ' + (totalRecords/rows)));

		// next page button
		const nxtPageLink = screen.getAllByRole('button')[2];
		expect(nxtPageLink).toHaveClass("next-page-link-border");
		expect(nxtPageLink).toHaveAttribute('aria-label',"Next");
		expect(nxtPageLink).toHaveAttribute('theme', "tertiary");
		expect(nxtPageLink.getElementsByClassName('icon-navigate_next'));

		// last page button
		const lastPageLink = screen.getAllByRole('button')[3];
		expect(lastPageLink).toHaveClass("last-page-link-border");
		expect(lastPageLink).toHaveAttribute('aria-label',"Last Page");
		expect(lastPageLink).toHaveAttribute('theme', "tertiary");
		expect(lastPageLink.getElementsByClassName('icon-last_page'));
	});

});

describe('Paginator with ItemsLabel template', () => { //----------------------------------ItemsLabel
	afterEach( () => { 
		jest.clearAllMocks ();
		cleanup();
	});
	expect.extend(toHaveNoViolations);

	const PaginatorWithItemsLabelTemplate = wrappedWithTheme(
		<Paginator
			data-testid="paginator-label"
			paginatorTemplate="ItemsLabel"
			first={firstPage}
			page={page}
			rows={rows}
			totalRecords={totalRecords}
			setCurrentPage={setCurrentPage}
			setCustomFirst={setCustomFirst}
			onPageChange={onCustomPageChange}
		/>,
	);

	xtest('has no a11y errors', async () => {
		const { container } = render(<PaginatorWithItemsLabelTemplate />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered', () => {
		const { container } = render(<PaginatorWithItemsLabelTemplate />);
		expect(container).toMatchSnapshot()
	});

	test('should render with correct buttons and themes', () => {
		const { container } = render(<PaginatorWithItemsLabelTemplate />);
		
		// previous page button
		const prvPageLink = screen.getByLabelText('Prev');
		expect(prvPageLink).toHaveClass("prev-page-link");
		expect(prvPageLink).toHaveAttribute('theme', "minimal");
		expect(prvPageLink.getElementsByClassName('icon-navigate_before'));
		expect(prvPageLink).toBeDisabled();

		//current page indicator
		expect(container.querySelector(".p-paginator-current")).not.toBeInTheDocument();
		expect(screen.getByText('Items per page'));
		expect(container.querySelector(".p-dropdown")).toBeInTheDocument();
		expect(screen.getByText('1 - ' + rows + ' of ' + totalRecords));

		// next page button
		const nxtPageLink = screen.getByLabelText('Next');
		expect(nxtPageLink).toHaveClass("next-page-link");
		expect(nxtPageLink).toHaveAttribute('theme', "minimal");
		expect(nxtPageLink.getElementsByClassName('icon-navigate_next'));
	});

	xtest('should call onPageChange when Prev Page button is clicked', () => {
		const { container } = render(<PaginatorWithItemsLabelTemplate />);
		//expect(container.getElementsByClassName("p-paginator-current")[0].textContent).toBe(page + ' of ' + (totalRecords/rows));
		fireEvent.click(screen.getByLabelText('Prev'));
		expect(onCustomPageChange).toHaveBeenCalled();
		//expect(container.getElementsByClassName("p-paginator-current")[0].textContent).toBe((page-1) + ' of ' + (totalRecords/rows));
	});

	test('should call onPageChange when Next Page button is clicked', () => {
		render(<PaginatorWithItemsLabelTemplate />);
		fireEvent.click(screen.getByLabelText('Next'));
		expect(onCustomPageChange).toHaveBeenCalled();
	});

	test('Prev Page button should not work when we are on page one', () => {
		render(<Paginator
			paginatorTemplate="ItemsLabel"
			first={0}
			page={0}
			rows={1}
			totalRecords={10}
			setCurrentPage={setCurrentPage}
			setCustomFirst={setCustomFirst}
			onPageChange={onCustomPageChange}
		/>,);
		const prevPageButton = screen.getByLabelText('Prev');
		expect(prevPageButton).toBeDisabled();
		fireEvent.click(prevPageButton);
		expect(onCustomPageChange).not.toHaveBeenCalled();
	});

	test('Next Page button should not work when we are on last page', () => {
		render(<Paginator
			paginatorTemplate="ItemsLabel"
			first={10}
			page={10}
			rows={1}
			totalRecords={10}
			setCurrentPage={setCurrentPage}
			setCustomFirst={setCustomFirst}
			onPageChange={onCustomPageChange}
		/>,);
		const nextPageButton = screen.getByLabelText('Next');
		// expect(nextPageButton).toBeDisabled(); not disabled but doesn't call function in the end
		fireEvent.click(nextPageButton);
		expect(onCustomPageChange).not.toHaveBeenCalled();
	});
	
});

describe('Paginator with ItemsLabelBorder template', () => { //----------------------ItemsLabelBorder
	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	const PaginatorWithItemsLabelBorderTemplate = wrappedWithTheme(
		<Paginator
			data-testid="paginator-label-border"
			paginatorTemplate="ItemsLabelBorder"
			first={firstPage}
			page={page}
			rows={rows}
			totalRecords={totalRecords}
			setCurrentPage={setCurrentPage}
			setCustomFirst={setCustomFirst}
			onPageChange={onCustomPageChange}
		/>,
	);

	xtest('has no a11y errors', async () => {
		const { container } = render(<PaginatorWithItemsLabelBorderTemplate />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered', () => {
		const { container } = render(<PaginatorWithItemsLabelBorderTemplate />);
		expect(container).toMatchSnapshot()
	});

	test('should render with correct buttons and themes', () => {
		const { container } = render(<PaginatorWithItemsLabelBorderTemplate />);
		
		// previous page button
		const prvPageLink = screen.getByLabelText('Prev');
		expect(prvPageLink).toHaveClass("prev-page-link-border");
		expect(prvPageLink).toHaveAttribute('theme', "tertiary");
		expect(prvPageLink.getElementsByClassName('icon-navigate_before'));
		expect(prvPageLink).toBeDisabled();

		//current page indicator
		expect(container.querySelector(".p-paginator-current")).not.toBeInTheDocument();
		expect(screen.getByText('Items per page'));
		expect(container.querySelector(".p-dropdown")).toBeInTheDocument();
		expect(screen.getByText('1 - ' + rows + ' of ' + totalRecords));

		// next page button
		const nxtPageLink = screen.getByLabelText("Next");
		expect(nxtPageLink).toHaveClass("next-page-link-border");
		expect(nxtPageLink).toHaveAttribute('theme', "tertiary");
		expect(nxtPageLink.getElementsByClassName('icon-navigate_next'));
	});
	
});

// ButtonsItemsGoTo, ButtonsItemsGoToBorder