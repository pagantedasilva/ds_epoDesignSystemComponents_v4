import React from 'react';
import { render, screen } from '@testing-library/react';
import { Paginator } from '..';

// Mock NeutralPaginator from '@epo/epods-react-components'
jest.mock('@epo/epods-react-components/lib/Components/Paginator', () => ({
  Paginator: jest.fn(({ paginatorTemplate, ...rest }) => (
    <div data-testid="neutral-paginator" data-template={paginatorTemplate} {...rest} />
  ))
}));

describe('Paginator Component', () => {
  it('should render the NeutralPaginator with correct template', () => {
    const ref = React.createRef();
    const props = {
      totalItems: 100,
      itemsPerPage: 10,
      currentPage: 1,
      onPageChange: jest.fn(),
    };

    render(<Paginator totalRecords={0} rows={0} first={0} page={undefined} setCurrentPage={function (e: any) {
      throw new Error('Function not implemented.');
    } } setCustomFirst={function (e: any) {
      throw new Error('Function not implemented.');
    } } {...props} ref={ref} />);

    // Assert the NeutralPaginator is rendered
    const paginatorElement = screen.getByTestId('neutral-paginator');
    expect(paginatorElement).toBeInTheDocument();

    // Verify the template prop is passed correctly
    expect(paginatorElement).toHaveAttribute('data-template', 'ButtonsItemsGoToCorporate');
  });
});
