import { cleanup, fireEvent, render, screen, act } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import React from 'react';

import { Breadcrumbs } from '../..';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Link } from '../../Link';
import { IItems } from '../types';

describe('Breadcrumbs component', () => {
  const BreadcrumbsWithThemeDefault = wrappedWithTheme(
    <Breadcrumbs data-testid="epo-breadcrumbs" collapsePopover={false}>
      <Link href="#parent">Home</Link>
      <Link href="#parent">Services</Link>
      <Link href="#parent">Platforms</Link>
      <Link href="#parent">Technologies</Link>
      <Link href="#parent">Prices</Link>
      <span>Current</span>
    </Breadcrumbs>
  );

  afterEach(cleanup);

  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<BreadcrumbsWithThemeDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    render(<BreadcrumbsWithThemeDefault />);

    expect(screen.getByTestId('epo-breadcrumbs')).toHaveAttribute('aria-label', 'Breadcrumbs navigation');
    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByText('Services')).toBeInTheDocument();
    expect(screen.getByText('Platforms')).toBeInTheDocument();
    expect(screen.getByText('Technologies')).toBeInTheDocument();
    expect(screen.getByText('Prices')).toBeInTheDocument();
  });

  test('is rendered with no items collapsed', () => {
    const BreadcrumbsWithTheme = wrappedWithTheme(
      <Breadcrumbs data-testid="epo-breadcrumbs">
        <Link href="#parent">Link 1</Link>
        <Link href="#parent">Link 2</Link>
        <Link href="#parent">Link 3</Link>
        <span>current</span>
      </Breadcrumbs>
    );
    render(<BreadcrumbsWithTheme />);
    expect(screen.getByText('Link 1')).toBeInTheDocument();
    expect(screen.getByText('Link 2')).toBeInTheDocument();
    expect(screen.getByText('Link 3')).toBeInTheDocument();
    expect(screen.getByText('current')).toBeInTheDocument();
    expect(screen.queryByText('...')).not.toBeInTheDocument();
  });

  test('is rendered from children and is collapsed', async () => {
    const BreadcrumbsWithTheme = wrappedWithTheme(
      <Breadcrumbs data-testid="epo-breadcrumbs" collapse collapsePopover={true}>
        <Link href="#parent">Home</Link>
        <Link href="#parent">About</Link>
        <Link href="#parent">Services</Link>
        <Link href="#parent">Platforms</Link>
        <Link href="#parent">Technologies</Link>
        <Link href="#parent">Projects</Link>
        <Link href="#parent">Prices</Link>
        <Link href="#parent">Other</Link>
        <span>Current</span>
      </Breadcrumbs>
    );
    render(<BreadcrumbsWithTheme />);
    await act(async () => {
      fireEvent.click(screen.getByTestId('epo-breadcrumb-collapsebtn'));
    });

    expect(screen.getByText('Platforms')).toBeInTheDocument();
    expect(screen.getByText('Technologies')).toBeInTheDocument();
  });

  test('is rendered with icons', () => {
    const BreadcrumbsWithTheme = wrappedWithTheme(
      <Breadcrumbs data-testid="epo-breadcrumbs">
        <Link href="#parent" iconBefore="home" className="icon-small" aria-label="Home Link Test" />
        <Link href="#parent" iconAfter="check" className="icon-small">
          Link 1
        </Link>
        <Link href="#parent" iconBefore="search" className="icon-small">
          Link 2
        </Link>
        <span>current</span>
      </Breadcrumbs>
    );
    render(<BreadcrumbsWithTheme />);
    const breadcrumbsItems = screen.getAllByRole('listitem');
    expect(breadcrumbsItems[0].getElementsByClassName('icon-home')[0]).toBeInTheDocument();
    expect(breadcrumbsItems[1].getElementsByClassName('icon-check')[0]).toBeInTheDocument();
    expect(breadcrumbsItems[2].getElementsByClassName('icon-search')[0]).toBeInTheDocument();
  });

  const values: IItems[] = [
    { home: true, href: '#parent' },
    { label: 'Link 1', href: '#parent' },
    { label: 'Link 2', href: '#parent' },
    { icon: 'search', label: 'Link 3', href: '#parent' },
    { label: 'Link 4', href: '#parent' },
    { label: 'Link 5', href: '#parent' },
    { label: 'Link 6', href: '#parent' },
    { label: 'Link 7', href: '#parent' },
    { label: 'Link 7', href: '#parent' },
  ];

  test('is collapsed', async () => {
    const BreadcrumbsWithTheme = wrappedWithTheme(<Breadcrumbs items={values} collapse={true} />);
    render(<BreadcrumbsWithTheme />);
    await fireEvent.click(screen.getByText('...'));
    expect(screen.getByText('Link 1')).toBeInTheDocument();
    expect(screen.getByText('Link 3')).toBeInTheDocument();
  });

  test('should display home icon', () => {
    const BreadcrumbsWithTheme = wrappedWithTheme(<Breadcrumbs items={values} />);
    render(<BreadcrumbsWithTheme />);
    expect(screen.getByLabelText('Homepage')).toBeInTheDocument();
  });

  test('should render with collapse popover', async () => {
    const BreadcrumbsWithTheme = wrappedWithTheme(<Breadcrumbs items={values} collapsePopover={true} collapse />);
    render(<BreadcrumbsWithTheme />);
    expect(screen.queryByText('...')).not.toBeInTheDocument();
    expect(screen.getByTestId('epo-breadcrumb-collapsebtn')).toBeInTheDocument();
    expect(screen.getByText('Link 1')).toBeInTheDocument();
    expect(screen.queryByText('Link 3')).not.toBeInTheDocument();
  });

  test('should open collapse popover when clicked', async () => {
    const BreadcrumbsWithTheme = wrappedWithTheme(<Breadcrumbs items={values} collapsePopover={true} collapse />);
    render(<BreadcrumbsWithTheme />);
    expect(screen.getByTestId('epo-breadcrumb-collapsebtn')).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByText('Link 3')).not.toBeInTheDocument();

    await act(async () => {
      fireEvent.click(screen.getByTestId('epo-breadcrumb-collapsebtn'));
    });
    expect(screen.getByTestId('epo-breadcrumb-collapsebtn')).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('Link 3')).toBeInTheDocument();
  });

  test('should call custom navigation handler on click when present', () => {
    const mockNavigate = jest.fn();
    const BreadcrumbsWithTheme = wrappedWithTheme(
      <Breadcrumbs items={values} collapsePopover={true} collapse onNavigate={mockNavigate} />
    );
    render(<BreadcrumbsWithTheme />);
    fireEvent.click(screen.getByText('Link 1'));
    expect(mockNavigate).toHaveBeenCalled();
  });
});
