import React from 'react';
import { render, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { Spinner } from '../';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('Spinner component', () => {
  const SpinnerWithThemeDefault = wrappedWithTheme(<Spinner theme="default" data-testid="epo-spinner"></Spinner>);

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<SpinnerWithThemeDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered with default theme when is not provided', () => {
    const SpinnerWithThemeDefault = wrappedWithTheme(<Spinner data-testid="epo-spinner" size='small'></Spinner>);
    const { getByTestId, queryByText } = render(<SpinnerWithThemeDefault />);
    expect(getByTestId('epo-spinner')).toHaveAttribute('theme', 'default');
    const textLoad = queryByText('Loading...');
    expect(textLoad).not.toBeInTheDocument();
  });

  test('Loading... is not rendered with size medium if loadingText is not enabled', () => {
    const SpinnerWithThemeDefault = wrappedWithTheme(<Spinner data-testid="epo-spinner" size='medium'></Spinner>);
    const { queryByText } = render(<SpinnerWithThemeDefault />);
    const textLoad = queryByText('Loading...');
    expect(textLoad).not.toBeInTheDocument();
  });

  test('Loading... is not rendered with size large if loadingText is not enabled', () => {
    const SpinnerWithThemeDefault = wrappedWithTheme(<Spinner data-testid="epo-spinner" size='large'></Spinner>);
    const { queryByText } = render(<SpinnerWithThemeDefault />);
    const textLoad = queryByText('Loading...');
    expect(textLoad).not.toBeInTheDocument();
  });

  test('Loading... is not rendered with size small even if loadingText is enabled', () => {
    const SpinnerWithThemeDefault = wrappedWithTheme(<Spinner data-testid="epo-spinner" size='small' loadingText></Spinner>);
    const { queryByText } = render(<SpinnerWithThemeDefault />);
    const textLoad = queryByText('Loading...');
    expect(textLoad).not.toBeInTheDocument();
  });

  test('Loading... is rendered with size medium if loadingText is enabled', () => {
    const SpinnerWithThemeDefault = wrappedWithTheme(<Spinner data-testid="epo-spinner" size='medium' loadingText></Spinner>);
    const { queryByText } = render(<SpinnerWithThemeDefault />);
    const textLoad = queryByText('Loading...');
    expect(textLoad).toBeInTheDocument();
    expect(textLoad).toHaveStyle(`
      color: var(--epods--color-text-primary);
      font-size: 18px;
      line-height: 26px;
      margin-top: 18px;
    `);
  });

  test('Loading... is rendered with size large if loadingText is enabled', () => {
    const SpinnerWithThemeDefault = wrappedWithTheme(<Spinner data-testid="epo-spinner" size='large' loadingText></Spinner>);
    const { queryByText } = render(<SpinnerWithThemeDefault />);
    const textLoad = queryByText('Loading...');
    expect(textLoad).toBeInTheDocument();
  });

  test('is rendered with default theme', () => {
    const { getByTestId } = render(<SpinnerWithThemeDefault />);

    expect(getByTestId('epo-spinner')).toHaveAttribute('theme', 'default');
  });

  test('is rendered with inherit theme', () => {
    const SpinnerWithTheme = wrappedWithTheme(<Spinner theme="inherit" data-testid="epo-spinner"></Spinner>);
    const { getByTestId } = render(<SpinnerWithTheme />);

    expect(getByTestId('epo-spinner')).toHaveAttribute('theme', 'inherit');
  });

  test('is rendered with error theme', () => {
    const SpinnerWithTheme = wrappedWithTheme(<Spinner theme="error" data-testid="epo-spinner"></Spinner>);
    const { getByTestId } = render(<SpinnerWithTheme />);

    expect(getByTestId('epo-spinner')).toHaveAttribute('theme', 'error');
  });

  test('is rendered with success theme', () => {
    const SpinnerWithTheme = wrappedWithTheme(<Spinner theme="success" data-testid="epo-spinner"></Spinner>);

    const { getByTestId } = render(<SpinnerWithTheme />);

    expect(getByTestId('epo-spinner')).toHaveAttribute('theme', 'success');
  });

  test('is rendered with warning theme', () => {
    const SpinnerWithTheme = wrappedWithTheme(<Spinner theme="warning" data-testid="epo-spinner"></Spinner>);
    const { getByTestId } = render(<SpinnerWithTheme />);

    expect(getByTestId('epo-spinner')).toHaveAttribute('theme', 'warning');
  });
});
