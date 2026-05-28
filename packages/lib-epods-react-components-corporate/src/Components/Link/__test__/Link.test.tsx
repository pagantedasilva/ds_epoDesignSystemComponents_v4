import React from 'react';
import '@testing-library/jest-dom';
import { screen, render } from '@testing-library/react';
import { Link } from '../';
import { LINK_ICON } from '../types';

describe('Link', () => {
  test('renders link', () => {
    render(<Link href="#">Link</Link>);

    expect(screen.getByRole('link')).toBeInTheDocument();
    expect(screen.getByRole('link')).toHaveAttribute('href', '#');
  });

  test('renders link with text', () => {
    render(<Link href="#">Link</Link>);

    expect(screen.getByRole('link')).toHaveTextContent('Link');
  });

  test('renders icon before text when hasIcon is BEFORE', () => {
    const { container } = render(
      <Link icon="open_in_new" hasIcon={LINK_ICON.before} href="#">
        Link
      </Link>
    );

    expect(container.querySelector('[aria-hidden="true"]')).toBeInTheDocument();
  });

  test('wraps link with span when hasIcon is LIST', () => {
    const { container } = render(
      <Link icon="open_in_new" hasIcon={LINK_ICON.list} href="#">
        Link
      </Link>
    );

    expect(container.querySelector('span[data-epo]')).toBeInTheDocument();
  });

  test('adds noopener noreferrer for target blank', () => {
    render(
      <Link href="https://example.com" target="_blank">
        External
      </Link>
    );

    expect(screen.getByRole('link')).toHaveAttribute('rel', 'noopener noreferrer');
  });

  test('does not render icon when hasIcon is not provided', () => {
    const { container } = render(<Link href="#">Link</Link>);

    expect(container.querySelector('[aria-hidden="true"]')).toBeNull();
  });

  test('renders custom ReactNode icon', () => {
    render(
      <Link hasIcon={LINK_ICON.before} href="#" icon={<span data-testid="custom-icon" />}>
        Link
      </Link>
    );

    expect(screen.getByTestId('custom-icon')).toBeInTheDocument();
  });

  test('forwards className to link', () => {
    render(
      <Link href="#" className="custom-class">
        Link
      </Link>
    );

    expect(screen.getByRole('link')).toHaveClass('custom-class');
  });
});
