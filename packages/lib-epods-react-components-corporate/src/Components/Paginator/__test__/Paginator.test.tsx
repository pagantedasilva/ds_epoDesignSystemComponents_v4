import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Paginator } from '..';

describe('Paginator', () => {
  const defaultProps = {
    totalRecords: 100,
    rows: 10,
    first: 0,
    page: 1,
    setCurrentPage: jest.fn(),
    setCustomFirst: jest.fn(),
  };

  it('renders without crashing', () => {
    const { container } = render(<Paginator {...defaultProps} />);
    expect(container).toBeInTheDocument();
  });

  it('renders the corporate-paginator container', () => {
    const { container } = render(<Paginator {...defaultProps} />);
    expect(container.querySelector('.corporate-paginator')).toBeInTheDocument();
  });

  it('renders the dropdown for items per page', () => {
    render(<Paginator {...defaultProps} />);
    expect(screen.getByText('10 Items per page')).toBeInTheDocument();
  });

  it('highlights the current page button', () => {
    render(<Paginator {...defaultProps} />);
    const currentPageButton = screen.getByRole('button', { name: '1' });
    expect(currentPageButton).toHaveClass('p-highlight');
  });

  it('renders previous and next buttons', () => {
    render(<Paginator {...defaultProps} />);
    expect(screen.getByLabelText('Prev')).toBeInTheDocument();
    expect(screen.getByLabelText('Next')).toBeInTheDocument();
  });

  it('disables previous button on first page', () => {
    render(<Paginator {...defaultProps} />);
    const prevButton = screen.getByLabelText('Prev');
    expect(prevButton).toHaveAttribute('disabled');
  });

  it('enables next button when not on last page', () => {
    render(<Paginator {...defaultProps} />);
    const nextButton = screen.getByLabelText('Next');
    expect(nextButton).not.toHaveAttribute('disabled');
  });
});