import React, { useState } from 'react';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { render, cleanup, screen, fireEvent } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { Paginator } from '..';

const firstPage = 0; // page index for Label, LabelBorder
const page = 2;
const rows = 2;
const totalRecords = 10;
const onCustomPageChange = jest.fn();

describe('Paginator with Label template', () => {
  afterEach(() => {
    jest.clearAllMocks();
    cleanup();
  });

  expect.extend(toHaveNoViolations);

  const PaginatorLabel = () => {
    const [customFirst, setCustomFirst] = useState(page);
    const [customRows, setCustomRows] = useState(rows);

    const onCustomPageChange = (event) => {
      setCustomFirst(event.first);
      setCustomRows(event.rows);
    };

    return (
      <Paginator
        template="Label"
        first={customFirst}
        rows={customRows}
        totalRecords={totalRecords}
        onPageChange={onCustomPageChange}
      />
    );
  };
  const PaginatorWithLabelTemplate = wrappedWithTheme(<PaginatorLabel />);

  test('has no a11y errors', async () => {
    const { container } = render(<PaginatorWithLabelTemplate />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { container } = render(<PaginatorWithLabelTemplate />);
    expect(container).toMatchSnapshot();
  });

  test('should render with correct buttons and themes', () => {
    const { container } = render(<PaginatorWithLabelTemplate />);

    // first page button
    const firstPageLink = screen.getByLabelText('First Page');
    expect(firstPageLink.parentElement).toHaveClass('first-page-link');
    expect(firstPageLink).toHaveAttribute('theme', 'tertiary-phantom');
    expect(firstPageLink.getElementsByClassName('page-link-icon')).toBeDefined();

    // previous page button
    const prvPageLink = screen.getByLabelText('Prev');
    expect(prvPageLink.parentElement).toHaveClass('prev-page-link');
    expect(prvPageLink).toHaveAttribute('theme', 'tertiary-phantom');
    expect(prvPageLink.getElementsByClassName('page-link-icon')).toBeDefined();

    //current page indicator
    expect(container.getElementsByClassName('p-paginator-current')).toBeDefined();
    expect(screen.getByText(page + ' of ' + totalRecords / rows)).toBeInTheDocument();
    expect(container.querySelector('input')).not.toBeInTheDocument();

    // next page button
    const nxtPageLink = screen.getByLabelText('Next');
    expect(nxtPageLink.parentElement).toHaveClass('next-page-link');
    expect(nxtPageLink).toHaveAttribute('theme', 'tertiary-phantom');
    expect(nxtPageLink.getElementsByClassName('page-link-icon')).toBeDefined();

    // last page button
    const lastPageLink = screen.getByLabelText('Last Page');
    expect(lastPageLink.parentElement).toHaveClass('last-page-link');
    expect(lastPageLink).toHaveAttribute('theme', 'tertiary-phantom');
    expect(lastPageLink.getElementsByClassName('page-link-icon')).toBeDefined();
  });

  test('should go to first page when First Page button is clicked', () => {
    const { container } = render(<PaginatorWithLabelTemplate />);
    expect(container.getElementsByClassName('p-paginator-current')[0].textContent).toBe(
      page + ' of ' + totalRecords / rows
    );
    fireEvent.click(screen.getByLabelText('First Page'));

    expect(container.getElementsByClassName('p-paginator-current')[0].textContent).toBe('1 of ' + totalRecords / rows);
  });

  test('should go to previous page when Prev Page button is clicked', () => {
    const { container } = render(<PaginatorWithLabelTemplate />);
    expect(container.getElementsByClassName('p-paginator-current')[0].textContent).toBe(
      page + ' of ' + totalRecords / rows
    );
    fireEvent.click(screen.getByLabelText('Prev'));

    expect(container.getElementsByClassName('p-paginator-current')[0].textContent).toBe(
      page - 1 + ' of ' + totalRecords / rows
    );
  });

  test('should go to next page when Next Page button is clicked', () => {
    const { container } = render(<PaginatorWithLabelTemplate />);
    expect(container.getElementsByClassName('p-paginator-current')[0].textContent).toBe(
      page + ' of ' + totalRecords / rows
    );
    fireEvent.click(screen.getByLabelText('Next'));

    expect(container.getElementsByClassName('p-paginator-current')[0].textContent).toBe(
      page + 1 + ' of ' + totalRecords / rows
    );
  });

  test('should go to last page when Last Page button is clicked', () => {
    const { container } = render(<PaginatorWithLabelTemplate />);
    expect(container.getElementsByClassName('p-paginator-current')[0].textContent).toBe(
      page + ' of ' + totalRecords / rows
    );
    fireEvent.click(screen.getByLabelText('Last Page'));

    expect(container.getElementsByClassName('p-paginator-current')[0].textContent).toBe(
      totalRecords / rows + ' of ' + totalRecords / rows
    );
  });

  test('First Page button should not work when we are on page one', () => {
    render(
      <Paginator
        data-testid="paginator-label"
        template="Label"
        first={0}
        rows={1}
        totalRecords={120}
        onPageChange={onCustomPageChange}
      />
    );
    const firstPageButton = screen.getByLabelText('First Page');
    expect(firstPageButton).toBeDisabled();
    fireEvent.click(firstPageButton);
    expect(onCustomPageChange).not.toHaveBeenCalled();
  });

  test('Prev Page button should not work when we are on page one', () => {
    render(
      <Paginator
        data-testid="paginator-label"
        template="Label"
        first={0}
        rows={1}
        totalRecords={10}
        onPageChange={onCustomPageChange}
      />
    );
    const prevPageButton = screen.getByLabelText('Prev');
    expect(prevPageButton).toBeDisabled();
    fireEvent.click(prevPageButton);
    expect(onCustomPageChange).not.toHaveBeenCalled();
  });

  test('Next Page button should not work when we are on last page', () => {
    render(
      <Paginator
        data-testid="paginator-label"
        template="Label"
        first={9}
        rows={1}
        totalRecords={10}
        onPageChange={onCustomPageChange}
      />
    );
    const nextPageButton = screen.getByLabelText('Next');
    expect(nextPageButton).toBeDisabled();
    fireEvent.click(nextPageButton);
    expect(onCustomPageChange).not.toHaveBeenCalled();
  });

  test('Last Page button should not work when we are on last page', () => {
    render(<Paginator data-testid="paginator-label" template="Label" first={9} rows={1} totalRecords={10} />);
    const lastPageButton = screen.getByLabelText('Last Page');
    expect(lastPageButton).toBeDisabled();
    fireEvent.click(lastPageButton);
    expect(onCustomPageChange).not.toHaveBeenCalled();
  });
});

describe('Paginator with LabelBorder template', () => {
  //--------------------------------LabelBorder
  afterEach(cleanup);

  expect.extend(toHaveNoViolations);

  const PaginatorWithLabelBorderTemplate = wrappedWithTheme(
    <Paginator
      data-testid="paginator-label-border"
      template="LabelBorder"
      first={firstPage}
      rows={rows}
      totalRecords={totalRecords}
      onPageChange={onCustomPageChange}
    />
  );

  test('has no a11y errors', async () => {
    const { container } = render(<PaginatorWithLabelBorderTemplate />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { container } = render(<PaginatorWithLabelBorderTemplate />);
    expect(container).toMatchSnapshot();
  });

  test('should render with correct buttons and themes', () => {
    const { container } = render(<PaginatorWithLabelBorderTemplate />);

    // first page button
    const firstPageLink = screen.getByLabelText('First Page');
    expect(firstPageLink.parentElement).toHaveClass('first-page-link-border');
    expect(firstPageLink).toHaveAttribute('theme', 'tertiary');
    expect(firstPageLink.getElementsByClassName('page-link-icon')).toBeDefined();

    // previous page button
    const prvPageLink = screen.getByLabelText('Prev');
    expect(prvPageLink.parentElement).toHaveClass('prev-page-link-border');
    expect(prvPageLink).toHaveAttribute('theme', 'tertiary');
    expect(prvPageLink.getElementsByClassName('page-link-icon')).toBeDefined();

    //current page indicator
    expect(container.getElementsByClassName('p-paginator-current')).toBeDefined();
    expect(screen.getByText(firstPage + 1 + ' of ' + totalRecords / rows)).toBeInTheDocument();
    expect(container.querySelector('input')).not.toBeInTheDocument();

    // next page button
    const nxtPageLink = screen.getByLabelText('Next');
    expect(nxtPageLink.parentElement).toHaveClass('next-page-link-border');
    expect(nxtPageLink).toHaveAttribute('theme', 'tertiary');
    expect(nxtPageLink.getElementsByClassName('page-link-icon')).toBeDefined();

    // last page button
    const lastPageLink = screen.getByLabelText('Last Page');
    expect(lastPageLink.parentElement).toHaveClass('last-page-link-border');
    expect(lastPageLink).toHaveAttribute('theme', 'tertiary');
    expect(lastPageLink.getElementsByClassName('page-link-icon')).toBeDefined();
  });

  // QA test? should have different border color on First and Previous Page buttons when on First Page
  // should have different border color on Next and Last Page buttons when on Last Page
});

describe('Paginator with GoTo template', () => {
  //----------------------------------------------GoTo
  afterEach(() => {
    jest.clearAllMocks();
    cleanup();
  });

  expect.extend(toHaveNoViolations);

  const PaginatorWithGoToTemplate = wrappedWithTheme(
    <Paginator
      data-testid="paginator-goto"
      template="GoTo"
      first={firstPage} // was 0
      //was 2
      rows={rows}
      totalRecords={totalRecords}
      onPageChange={onCustomPageChange}
    />
  );

  test.skip('has no a11y errors', async () => {
    const { container } = render(<PaginatorWithGoToTemplate />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { container } = render(<PaginatorWithGoToTemplate />);
    expect(container).toMatchSnapshot();
  });

  test('should render with correct buttons and themes', () => {
    const { container } = render(<PaginatorWithGoToTemplate />);

    // first page button
    const firstPageLink = screen.getByLabelText('First Page');
    expect(firstPageLink.parentElement).toHaveClass('first-page-link');
    expect(firstPageLink).toHaveAttribute('theme', 'tertiary-phantom');
    expect(firstPageLink.getElementsByClassName('page-link-icon')).toBeDefined();

    // previous page button
    const prvPageLink = screen.getByLabelText('Prev');
    expect(prvPageLink.parentElement).toHaveClass('prev-page-link');
    expect(prvPageLink).toHaveAttribute('theme', 'tertiary-phantom');
    expect(prvPageLink.getElementsByClassName('page-link-icon')).toBeDefined();

    //current page indicator
    expect(container.querySelector('.p-paginator-current')).not.toBeInTheDocument();
    expect(screen.queryByText(' of ' + totalRecords / rows)).not.toBeInTheDocument();
    expect(container.querySelector('input')).toBeInTheDocument();

    // next page button
    const nxtPageLink = screen.getByLabelText('Next');
    expect(nxtPageLink.parentElement).toHaveClass('next-page-link');
    expect(nxtPageLink).toHaveAttribute('theme', 'tertiary-phantom');
    expect(nxtPageLink.getElementsByClassName('page-link-icon')).toBeDefined();

    // last page button
    const lastPageLink = screen.getByLabelText('Last Page');
    expect(lastPageLink.parentElement).toHaveClass('last-page-link');
    expect(lastPageLink).toHaveAttribute('theme', 'tertiary-phantom');
    expect(lastPageLink.getElementsByClassName('page-link-icon')).toBeDefined();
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

  test.skip('First Page button should not work when we are on page one', () => {
    const { container } = render(
      <Paginator
        data-testid="paginator-goto"
        template="GoTo"
        first={0}
        rows={1}
        totalRecords={120}
        onPageChange={onCustomPageChange}
      />
    );
    console.log('GOTO Prev before: ' + container.querySelector('input')?.value);
    const firstPageButton = screen.getByLabelText('First Page');
    expect(firstPageButton).toBeDisabled();
    fireEvent.click(firstPageButton);
    console.log('GOTO Prev after: ' + container.querySelector('input')?.value);
    expect(onCustomPageChange).not.toHaveBeenCalled();
  });
});

describe('Paginator with GoToBorder template', () => {
  //----------------------------------GoToBorder
  afterEach(cleanup);

  expect.extend(toHaveNoViolations);

  const PaginatorWithGoToBorderTemplate = wrappedWithTheme(
    <Paginator
      template="GoToBorder"
      first={firstPage}
      rows={rows}
      totalRecords={totalRecords}
      onPageChange={onCustomPageChange}
    />
  );

  test.skip('has no a11y errors', async () => {
    const { container } = render(<PaginatorWithGoToBorderTemplate />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { container } = render(<PaginatorWithGoToBorderTemplate />);
    expect(container).toMatchSnapshot();
  });

  test('should render with correct buttons and themes', () => {
    const { container } = render(<PaginatorWithGoToBorderTemplate />);

    // first page button
    const firstPageLink = screen.getByLabelText('First Page');
    expect(firstPageLink.parentElement).toHaveClass('first-page-link-border');
    expect(firstPageLink).toHaveAttribute('theme', 'tertiary');
    expect(firstPageLink.getElementsByClassName('page-link-icon')).toBeDefined();

    // previous page button
    const prvPageLink = screen.getByLabelText('Prev');
    expect(prvPageLink.parentElement).toHaveClass('prev-page-link-border');
    expect(prvPageLink).toHaveAttribute('theme', 'tertiary');
    expect(prvPageLink.getElementsByClassName('page-link-icon')).toBeDefined();

    //current page indicator
    expect(container.querySelector('.p-paginator-current')).not.toBeInTheDocument();
    expect(screen.queryByText(' of ' + totalRecords / rows)).not.toBeInTheDocument();
    expect(container.querySelector('input')).toBeInTheDocument();

    // next page button
    const nxtPageLink = screen.getByLabelText('Next');
    expect(nxtPageLink.parentElement).toHaveClass('next-page-link-border');
    expect(nxtPageLink).toHaveAttribute('theme', 'tertiary');
    expect(nxtPageLink.getElementsByClassName('page-link-icon')).toBeDefined();

    // last page button
    const lastPageLink = screen.getByLabelText('Last Page');
    expect(lastPageLink.parentElement).toHaveClass('last-page-link-border');
    expect(lastPageLink).toHaveAttribute('theme', 'tertiary');
    expect(lastPageLink.getElementsByClassName('page-link-icon')).toBeDefined();
  });
});

describe('Paginator with GoToLabel template', () => {
  //------------------------------------GoToLabel
  afterEach(() => {
    jest.clearAllMocks();
    cleanup();
  });

  expect.extend(toHaveNoViolations);

  const PaginatorWithGoToLabelTemplate = wrappedWithTheme(
    <Paginator
      data-testid="paginator-goto"
      template="GoToLabel"
      first={firstPage} // was 0
      //was 2
      rows={rows}
      totalRecords={totalRecords}
      onPageChange={onCustomPageChange}
    />
  );

  test.skip('has no a11y errors', async () => {
    const { container } = render(<PaginatorWithGoToLabelTemplate />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { container } = render(<PaginatorWithGoToLabelTemplate />);
    expect(container).toMatchSnapshot();
  });

  test('should render with correct buttons and themes', () => {
    const { container } = render(<PaginatorWithGoToLabelTemplate />);

    // first page button
    const firstPageLink = screen.getAllByRole('button')[0];
    expect(firstPageLink.parentElement).toHaveClass('first-page-link');
    expect(firstPageLink).toHaveAttribute('aria-label', 'First Page');
    expect(firstPageLink).toHaveAttribute('theme', 'tertiary-phantom');
    expect(firstPageLink.getElementsByClassName('page-link-icon')).toBeDefined();

    // previous page button
    const prvPageLink = screen.getAllByRole('button')[1];
    expect(prvPageLink.parentElement).toHaveClass('prev-page-link');
    expect(prvPageLink).toHaveAttribute('aria-label', 'Prev');
    expect(prvPageLink).toHaveAttribute('theme', 'tertiary-phantom');
    expect(prvPageLink.getElementsByClassName('page-link-icon')).toBeDefined();

    //current page indicator
    expect(container.querySelector('.p-paginator-current')).not.toBeInTheDocument();
    expect(container.querySelector('input')).toBeInTheDocument();
    expect(screen.getByText('of ' + totalRecords / rows)).toBeInTheDocument();

    // next page button
    const nxtPageLink = screen.getAllByRole('button')[2];
    expect(nxtPageLink.parentElement).toHaveClass('next-page-link');
    expect(nxtPageLink).toHaveAttribute('aria-label', 'Next');
    expect(nxtPageLink).toHaveAttribute('theme', 'tertiary-phantom');
    expect(nxtPageLink.getElementsByClassName('page-link-icon')).toBeDefined();

    // last page button
    const lastPageLink = screen.getAllByRole('button')[3];
    expect(lastPageLink.parentElement).toHaveClass('last-page-link');
    expect(lastPageLink).toHaveAttribute('aria-label', 'Last Page');
    expect(lastPageLink).toHaveAttribute('theme', 'tertiary-phantom');
    expect(lastPageLink.getElementsByClassName('page-link-icon')).toBeDefined();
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
});

describe('Paginator with GoToLabelBorder template', () => {
  //------------------------GoToLabelBorder
  afterEach(cleanup);

  expect.extend(toHaveNoViolations);

  const PaginatorWithGoToLabelBorderTemplate = wrappedWithTheme(
    <Paginator
      data-testid="paginator-goto"
      template="GoToLabelBorder"
      first={firstPage} // was 0
      //was 2
      rows={rows}
      totalRecords={totalRecords}
      onPageChange={onCustomPageChange}
    />
  );

  test.skip('has no a11y errors', async () => {
    const { container } = render(<PaginatorWithGoToLabelBorderTemplate />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { container } = render(<PaginatorWithGoToLabelBorderTemplate />);
    expect(container).toMatchSnapshot();
  });

  test('should render with correct buttons and themes', () => {
    const { container } = render(<PaginatorWithGoToLabelBorderTemplate />);

    // first page button
    const firstPageLink = screen.getAllByRole('button')[0];
    expect(firstPageLink.parentElement).toHaveClass('first-page-link-border');
    expect(firstPageLink).toHaveAttribute('aria-label', 'First Page');
    expect(firstPageLink).toHaveAttribute('theme', 'tertiary');
    expect(firstPageLink.getElementsByClassName('page-link-icon')).toBeDefined();
    expect(firstPageLink).toBeDisabled();

    // previous page button
    const prvPageLink = screen.getAllByRole('button')[1];
    expect(prvPageLink.parentElement).toHaveClass('prev-page-link-border');
    expect(prvPageLink).toHaveAttribute('aria-label', 'Prev');
    expect(prvPageLink).toHaveAttribute('theme', 'tertiary');
    expect(prvPageLink.getElementsByClassName('page-link-icon')).toBeDefined();
    expect(prvPageLink).toBeDisabled();

    //current page indicator
    expect(container.querySelector('.p-paginator-current')).not.toBeInTheDocument();
    expect(container.querySelector('input')).toBeInTheDocument();
    expect(screen.getByText('of ' + totalRecords / rows)).toBeInTheDocument();

    // next page button
    const nxtPageLink = screen.getAllByRole('button')[2];
    expect(nxtPageLink.parentElement).toHaveClass('next-page-link-border');
    expect(nxtPageLink).toHaveAttribute('aria-label', 'Next');
    expect(nxtPageLink).toHaveAttribute('theme', 'tertiary');
    expect(nxtPageLink.getElementsByClassName('page-link-icon')).toBeDefined();

    // last page button
    const lastPageLink = screen.getAllByRole('button')[3];
    expect(lastPageLink.parentElement).toHaveClass('last-page-link-border');
    expect(lastPageLink).toHaveAttribute('aria-label', 'Last Page');
    expect(lastPageLink).toHaveAttribute('theme', 'tertiary');
    expect(lastPageLink.getElementsByClassName('page-link-icon')).toBeDefined();
  });
});

describe('Paginator with ItemsLabel template', () => {
  //----------------------------------ItemsLabel
  afterEach(() => {
    jest.clearAllMocks();
    cleanup();
  });

  expect.extend(toHaveNoViolations);

  const PaginatorWithItemsLabelTemplate = wrappedWithTheme(
    <Paginator
      data-testid="paginator-label"
      template="ItemsLabel"
      first={0}
      rows={2}
      totalRecords={10}
      onPageChange={onCustomPageChange}
    />
  );

  test.skip('has no a11y errors', async () => {
    const { container } = render(<PaginatorWithItemsLabelTemplate />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { container } = render(<PaginatorWithItemsLabelTemplate />);
    expect(container).toMatchSnapshot();
  });

  test('should render with correct buttons and themes', () => {
    const { container } = render(<PaginatorWithItemsLabelTemplate />);

    expect(container.querySelector('.p-paginator-current')).not.toBeInTheDocument();
    expect(screen.getByText('Items per page')).toBeInTheDocument();
    expect(container.querySelector('.p-dropdown')).toBeInTheDocument();
    expect(screen.getByText('1 - ' + 2 + ' of ' + 10)).toBeInTheDocument();

    // previous page button
    const prvPageLink = screen.getByLabelText('Prev');
    expect(prvPageLink.parentElement).toHaveClass('prev-page-link');
    expect(prvPageLink).toHaveAttribute('theme', 'tertiary-phantom');
    expect(prvPageLink.getElementsByClassName('page-link-icon')).toBeDefined();
    expect(prvPageLink).toBeDisabled();

    // next page button
    const nxtPageLink = screen.getByLabelText('Next');
    expect(nxtPageLink.parentElement).toHaveClass('next-page-link');
    expect(nxtPageLink).toHaveAttribute('theme', 'tertiary-phantom');
    expect(nxtPageLink.getElementsByClassName('page-link-icon')).toBeDefined();
  });

  test('should set the rowsPerPageOptions options correctly', () => {
    const rowsPerPageOptions = [1, 5, 10];

    const { container } = render(<Paginator template="ItemsLabel" rowsPerPageOptions={rowsPerPageOptions} />);

    const dropdown = container.getElementsByClassName('p-dropdown')[0];

    fireEvent.click(dropdown);

    rowsPerPageOptions.forEach((value) => {
      expect(screen.getByText(value.toString())).toBeInTheDocument();
    });
  });

  test('should set the rowsPerPageDropdownLabel prop rectly', () => {
    const labelText = 'Items per row';

    render(
      <Paginator
        template="ButtonsItemsGoToCorporate"
        first={0}
        rows={10}
        totalRecords={120}
        rowsPerPageDropdownLabel={labelText}
      />
    );

    expect(screen.getByText(/\bItems per row\b/)).toBeInTheDocument();
  });

  test.skip('should show items per page list when clicked on dropdown', () => {
    const { container } = render(<PaginatorWithItemsLabelTemplate />);
    fireEvent.click(container.querySelector('.p-dropdown') as HTMLElement);
    expect(screen.getByText('5', { selector: 'li' })).toBeInTheDocument();
    expect(screen.getByText('10', { selector: 'li' })).toBeInTheDocument();
    expect(screen.getByText('20', { selector: 'li' })).toBeInTheDocument();
    expect(screen.getByText('50', { selector: 'li' })).toBeInTheDocument();
  });

  test('should call onPageChange when Next Page button is clicked', () => {
    render(<PaginatorWithItemsLabelTemplate />);
    fireEvent.click(screen.getByLabelText('Next'));
    expect(onCustomPageChange).toHaveBeenCalled();
  });

  test('Prev Page button should not work when we are on page one', () => {
    render(<Paginator template="ItemsLabel" first={0} rows={1} totalRecords={10} onPageChange={onCustomPageChange} />);
    const prevPageButton = screen.getByLabelText('Prev');
    expect(prevPageButton).toBeDisabled();
    fireEvent.click(prevPageButton);
    expect(onCustomPageChange).not.toHaveBeenCalled();
  });

  test('Next Page button should not work when we are on last page', () => {
    render(<Paginator template="ItemsLabel" first={10} rows={1} totalRecords={10} onPageChange={onCustomPageChange} />);
    const nextPageButton = screen.getByLabelText('Next');
    fireEvent.click(nextPageButton);
    expect(onCustomPageChange).not.toHaveBeenCalled();
  });
});

describe('Paginator with ItemsLabelBorder template', () => {
  //----------------------ItemsLabelBorder
  afterEach(cleanup);

  expect.extend(toHaveNoViolations);

  const PaginatorWithItemsLabelBorderTemplate = wrappedWithTheme(
    <Paginator
      data-testid="paginator-label-border"
      template="ItemsLabelBorder"
      first={firstPage}
      rows={rows}
      totalRecords={totalRecords}
      onPageChange={onCustomPageChange}
    />
  );

  test.skip('has no a11y errors', async () => {
    const { container } = render(<PaginatorWithItemsLabelBorderTemplate />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { container } = render(<PaginatorWithItemsLabelBorderTemplate />);
    expect(container).toMatchSnapshot();
  });

  test('should render with correct buttons and themes', () => {
    const { container } = render(<PaginatorWithItemsLabelBorderTemplate />);

    // previous page button
    const prvPageLink = screen.getByLabelText('Prev');
    expect(prvPageLink.parentElement).toHaveClass('prev-page-link-border');
    expect(prvPageLink).toHaveAttribute('theme', 'tertiary');
    expect(prvPageLink.getElementsByClassName('page-link-icon')).toBeDefined();
    expect(prvPageLink).toBeDisabled();

    //current page indicator
    expect(container.querySelector('.p-paginator-current')).not.toBeInTheDocument();
    expect(screen.getByText('Items per page')).toBeInTheDocument();
    expect(container.querySelector('.p-dropdown')).toBeInTheDocument();
    expect(screen.getByText('1 - ' + rows + ' of ' + totalRecords)).toBeInTheDocument();

    // next page button
    const nxtPageLink = screen.getByLabelText('Next');
    expect(nxtPageLink.parentElement).toHaveClass('next-page-link-border');
    expect(nxtPageLink).toHaveAttribute('theme', 'tertiary');
    expect(nxtPageLink.getElementsByClassName('page-link-icon')).toBeDefined();
  });
});

describe('Paginator with ButtonsItemsGoTo template', () => {
  //----------------------ButtonsItemsGoTo
  afterEach(() => {
    jest.clearAllMocks();
    cleanup();
  });

  expect.extend(toHaveNoViolations);

  const PaginatorWithButtonsItemsGoToTemplate = wrappedWithTheme(
    <Paginator
      template="ButtonsItemsGoTo"
      first={firstPage} // was 0
      //was 2
      rows={rows}
      totalRecords={totalRecords}
      onPageChange={onCustomPageChange}
    />
  );

  test.skip('has no a11y errors', async () => {
    const { container } = render(<PaginatorWithButtonsItemsGoToTemplate />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { container } = render(<PaginatorWithButtonsItemsGoToTemplate />);
    expect(container).toMatchSnapshot();
  });

  test('should render with correct buttons and themes', () => {
    const { container } = render(<PaginatorWithButtonsItemsGoToTemplate />);

    // first page button
    const firstPageLink = screen.getByLabelText('First Page');
    expect(firstPageLink.parentElement).toHaveClass('first-page-link');
    expect(firstPageLink).toHaveAttribute('theme', 'tertiary-phantom');
    expect(firstPageLink.getElementsByClassName('page-link-icon')).toBeDefined();

    // previous page button
    const prvPageLink = screen.getByLabelText('Prev');
    expect(prvPageLink.parentElement).toHaveClass('prev-page-link');
    expect(prvPageLink).toHaveAttribute('theme', 'tertiary-phantom');
    expect(prvPageLink.getElementsByClassName('page-link-icon')).toBeDefined();

    //current page indicator
    expect(container.querySelector('.p-paginator-current')).not.toBeInTheDocument();
    expect(screen.queryByText(' of ' + totalRecords / rows)).not.toBeInTheDocument();
    const pageButtons = container.querySelector('.p-paginator-pages');
    expect(pageButtons?.childNodes.length).toBe(pageButtons?.hasChildNodes ? totalRecords / rows : 0);

    // next page button
    const nxtPageLink = screen.getByLabelText('Next');
    expect(nxtPageLink.parentElement).toHaveClass('next-page-link');
    expect(nxtPageLink).toHaveAttribute('theme', 'tertiary-phantom');
    expect(nxtPageLink.getElementsByClassName('page-link-icon')).toBeDefined();

    // last page button
    const lastPageLink = screen.getByLabelText('Last Page');
    expect(lastPageLink.parentElement).toHaveClass('last-page-link');
    expect(lastPageLink).toHaveAttribute('theme', 'tertiary-phantom');
    expect(lastPageLink.getElementsByClassName('page-link-icon')).toBeDefined();
    expect(container.querySelector('.p-dropdown')).toBeInTheDocument();
    expect(container.querySelector('div[data-baseweb="base-input"] input')).toBeInTheDocument();
  });

  test('should call onPageChange when Next Page button is clicked', () => {
    render(<PaginatorWithButtonsItemsGoToTemplate />);
    fireEvent.click(screen.getByLabelText('Next'));
    expect(onCustomPageChange).toHaveBeenCalled();
  });

  test('should call onPageChange when Last Page button is clicked', () => {
    render(<PaginatorWithButtonsItemsGoToTemplate />);
    fireEvent.click(screen.getByLabelText('Last Page'));
    expect(onCustomPageChange).toHaveBeenCalled();
  });

  test.skip('should show items per page list when clicked on dropdown', () => {
    const { container } = render(<PaginatorWithButtonsItemsGoToTemplate />);
    fireEvent.click(container.querySelector('.p-dropdown') as HTMLElement);
    expect(screen.getByText('5', { selector: 'li' })).toBeInTheDocument();
    expect(screen.getByText('10', { selector: 'li' })).toBeInTheDocument();
    expect(screen.getByText('20', { selector: 'li' })).toBeInTheDocument();
    expect(screen.getByText('50', { selector: 'li' })).toBeInTheDocument();
  });
});

describe('Paginator with ButtonsItemsGoToBorder template', () => {
  //----------ButtonsItemsGoToBorder
  afterEach(cleanup);

  expect.extend(toHaveNoViolations);

  const PaginatorWithButtonsItemsGoToBorderTemplate = wrappedWithTheme(
    <Paginator
      template="ButtonsItemsGoToBorder"
      first={firstPage}
      rows={rows}
      totalRecords={totalRecords}
      onPageChange={onCustomPageChange}
    />
  );

  test('is rendered', () => {
    const { container } = render(<PaginatorWithButtonsItemsGoToBorderTemplate />);
    expect(container).toMatchSnapshot();
  });

  //QA prev & next PageLink does not have class
  test.skip('should render with correct buttons and themes', () => {
    const { container } = render(<PaginatorWithButtonsItemsGoToBorderTemplate />);

    // first page button
    const firstPageLink = screen.getByLabelText('First Page');
    expect(firstPageLink.parentElement).toHaveClass('first-page-link-border');
    expect(firstPageLink).toHaveAttribute('theme', 'tertiary');
    expect(firstPageLink.getElementsByClassName('page-link-icon')).toBeDefined();

    // previous page button
    const prvPageLink = screen.getByLabelText('Prev');
    expect(prvPageLink).toHaveAttribute('theme', 'tertiary');
    expect(prvPageLink.getElementsByClassName('page-link-icon')).toBeDefined();

    //current page indicator
    expect(container.querySelector('.p-paginator-current')).not.toBeInTheDocument();
    expect(screen.queryByText(' of ' + totalRecords / rows)).not.toBeInTheDocument();
    expect(container.querySelector('div[data-baseweb="base-input"] input')).toBeInTheDocument();
    const pageButtons = container.querySelector('.p-paginator-pages');
    expect(pageButtons?.childNodes.length).toBe(pageButtons?.hasChildNodes ? totalRecords / rows : 0);

    // next page button
    const nxtPageLink = screen.getByLabelText('Next');
    expect(nxtPageLink).toHaveAttribute('theme', 'tertiary');
    expect(nxtPageLink.getElementsByClassName('page-link-icon')).toBeDefined();

    // last page button
    const lastPageLink = screen.getByLabelText('Last Page');
    expect(lastPageLink.parentElement).toHaveClass('last-page-link-border');
    expect(lastPageLink).toHaveAttribute('theme', 'tertiary');
    expect(lastPageLink.getElementsByClassName('page-link-icon')).toBeDefined();
  });
});

const PaginatorToolbar = (props: any) => {
  const [customFirst, setCustomFirst] = useState(totalRecords - 1);
  const [customRows, setCustomRows] = useState(rows);
  const [currentPage, setCurrentPage] = useState([{ label: 1, id: 1 }]);

  const onCustomPageChange = (event) => {
    setCustomFirst(event.first);
    setCustomRows(event.rows);
    setCurrentPage([{ label: event.page + 1, id: event.page + 1 }]);
  };

  return (
    <Paginator
      template="Toolbar"
      first={customFirst}
      rows={customRows}
      totalRecords={totalRecords}
      onPageChange={onCustomPageChange}
    />
  );
};

describe('Paginator with Toolbar template', () => {
  afterEach(cleanup);

  expect.extend(toHaveNoViolations);
  const PaginatorWithToolbarTemplate = wrappedWithTheme(<PaginatorToolbar />);

  test.skip('has no a11y errors', async () => {
    const { container } = render(<PaginatorWithToolbarTemplate />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { container } = render(<PaginatorWithToolbarTemplate />);
    expect(container).toMatchSnapshot();
  });

  test('should render with correct buttons and themes', () => {
    const { container } = render(<PaginatorWithToolbarTemplate />);

    // first page button
    const firstPageLink = screen.getByLabelText('First page');
    expect(firstPageLink).toHaveClass('first-page-toolbar');
    expect(firstPageLink).toHaveAttribute('theme', 'tertiary-phantom');
    expect(firstPageLink.getElementsByClassName('page-link-icon')).toBeDefined();

    // previous page button
    const prvPageLink = screen.getByLabelText('Prev');
    expect(prvPageLink).toHaveClass('prev-page-toolbar');
    expect(prvPageLink).toHaveAttribute('theme', 'tertiary-phantom');
    expect(prvPageLink.getElementsByClassName('page-link-icon')).toBeDefined();

    //current page indicator
    expect(container.querySelector('.p-paginator-current')).not.toBeInTheDocument();
    expect(screen.queryByText(' of ' + totalRecords / rows)).not.toBeInTheDocument();
    expect(container.querySelector('.p-paginator-pages')).not.toBeInTheDocument();
    expect(screen.getByLabelText('paginator-dropdown')).toBeInTheDocument();
    expect(container.querySelector('.icon-keyboard_arrow_down')).toBeInTheDocument();

    // next page button
    const nxtPageLink = screen.getByLabelText('Next');
    expect(nxtPageLink).toHaveClass('next-page-toolbar');
    expect(nxtPageLink).toHaveAttribute('theme', 'tertiary-phantom');
    expect(nxtPageLink.getElementsByClassName('page-link-icon')).toBeDefined();

    // last page button
    const lastPageLink = screen.getByLabelText('Last page');
    expect(lastPageLink).toHaveClass('last-page-toolbar');
    expect(lastPageLink).toHaveAttribute('theme', 'tertiary-phantom');
    expect(lastPageLink.getElementsByClassName('page-link-icon')).toBeDefined();
  });

  test('First Page button should not work when we are on page one', () => {
    render(<Paginator template="Toolbar" first={0} rows={1} totalRecords={10} onPageChange={onCustomPageChange} />);
    const firstPageButton = screen.getByLabelText('First page');
    expect(firstPageButton).toBeDisabled();
    fireEvent.click(firstPageButton);
    expect(onCustomPageChange).not.toHaveBeenCalled();
  });

  test('Prev Page button should not work when we are on page one', () => {
    render(<Paginator template="Toolbar" first={0} rows={1} totalRecords={120} onPageChange={onCustomPageChange} />);
    const prevPageButton = screen.getByLabelText('Prev');
    expect(prevPageButton).toBeDisabled();
    fireEvent.click(prevPageButton);
    expect(onCustomPageChange).not.toHaveBeenCalled();
  });

  test('Next Page button should not work when we are on last page', () => {
    render(<Paginator template="Toolbar" first={9} rows={1} totalRecords={10} onPageChange={onCustomPageChange} />);
    const nextPageButton = screen.getByLabelText('Next');
    expect(nextPageButton).toBeDisabled();
    fireEvent.click(nextPageButton);
    expect(onCustomPageChange).not.toHaveBeenCalled();
  });

  test('Last Page button should not work when we are on last page', () => {
    render(<Paginator template="Toolbar" first={9} rows={1} totalRecords={10} onPageChange={onCustomPageChange} />);
    const lastPageButton = screen.getByLabelText('Last page');
    expect(lastPageButton).toBeDisabled();
    fireEvent.click(lastPageButton);
    expect(onCustomPageChange).not.toHaveBeenCalled();
  });

  test.skip('should show available pages list when clicked on dropdown', () => {
    const { container } = render(<PaginatorWithToolbarTemplate />);
    expect(container.querySelector('.icon-keyboard_arrow_down')).toBeInTheDocument();

    fireEvent.click(screen.getByLabelText('paginator-dropdown'));

    expect(container.querySelectorAll('li')).toHaveLength(5);
    expect(screen.getByText('2')).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();
    expect(screen.getByText('4')).toBeInTheDocument();
    expect(screen.getByText('5')).toBeInTheDocument();
    expect(container.querySelector('.icon-keyboard_arrow_up')).toBeInTheDocument();
  });
});
