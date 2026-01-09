import { cleanup, render, screen, waitForElementToBeRemoved } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import React from 'react';

import { Snackbar } from '..';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

const text = 'Snackbar component body text prop text';
const title = 'Snackbar component body title prop text';
const link = { text: 'Open page', url: 'http://www.test.com' };

describe('Snackbar component', () => {
  const SnackbarWithThemeDefault = wrappedWithTheme(
    <Snackbar text={text} title={title} displayTitleOnTooltip={false} link={link} data-testid="epo-feedback" />
  );

  afterEach(cleanup);

  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<SnackbarWithThemeDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    render(<SnackbarWithThemeDefault />);
    expect(screen.getByText(text)).toBeInTheDocument();
    expect(screen.getByText(title)).toBeInTheDocument();
    expect(screen.getByText(link.text)).toBeInTheDocument();
  });

  test('does not render title in DOM when displayTitleOnTooltip is true', () => {
    const SnackbarWithTooltipTitle = wrappedWithTheme(
      <Snackbar text={text} title={title} displayTitleOnTooltip={true} link={link} data-testid="epo-feedback" />
    );

    render(<SnackbarWithTooltipTitle />);

    expect(screen.getByText(text)).toBeInTheDocument();

    expect(screen.queryByText(title)).not.toBeInTheDocument();
  });

  test('is autohide', async () => {
    const SnackbarWithTheme = wrappedWithTheme(
      <Snackbar
        text="Here is a clear explanation of the message props: autohide duration = 100"
        autoHideDuration={100}
        data-testid="epo-feedback"
      />
    );
    render(<SnackbarWithTheme />);

    expect(
      screen.getByText('Here is a clear explanation of the message props: autohide duration = 100')
    ).toBeInTheDocument();

    await waitForElementToBeRemoved(() => screen.queryByTestId('epo-feedback'));

    expect(screen.queryByTestId('epo-feedback')).not.toBeInTheDocument();
  });
});
