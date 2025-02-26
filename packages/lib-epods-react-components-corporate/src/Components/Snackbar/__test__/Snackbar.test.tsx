import { cleanup, render, screen, waitFor, waitForElementToBeRemoved } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import React from 'react';

import { Snackbar } from '..';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

const text = 'Feedback component body text prop text';
const title = 'Feedback component body title prop text';
const link = { text: 'Open page', url: 'http://www.test.com' };

describe('Feedback component', () => {
  const FeedbackWithThemeDefault = wrappedWithTheme(
    <Snackbar text={text} title={title} link={link} kind="info" data-testid="epo-feedback" />
  );

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<FeedbackWithThemeDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    render(<FeedbackWithThemeDefault />);
    expect(screen.getByText(text)).toBeInTheDocument();
    expect(screen.getByText(title)).toBeInTheDocument();
    expect(screen.getByText(link.text)).toBeInTheDocument();
  });

  test('is kind of info', () => {
    const FeedbackWithTheme = wrappedWithTheme(
      <Snackbar text="Feedback message" kind="info" data-testid="epo-feedback" />
    );
    render(<FeedbackWithTheme />);
    expect(screen.getByText('Information:')).toBeInTheDocument();
  });

  test('is kind of positive', () => {
    const FeedbackWithTheme = wrappedWithTheme(
      <Snackbar text="Feedback message" kind="positive" data-testid="epo-feedback" />
    );
    render(<FeedbackWithTheme />);
    expect(screen.getByText('Success:')).toBeInTheDocument();
  });

  test('is kind of warning', () => {
    const FeedbackWithTheme = wrappedWithTheme(
      <Snackbar text="Feedback message" kind="warning" data-testid="epo-feedback" />
    );
    render(<FeedbackWithTheme />);
    expect(screen.getByText('Warning:')).toBeInTheDocument();
  });

  test('is kind of negative', () => {
    const FeedbackWithTheme = wrappedWithTheme(
      <Snackbar text="Feedback message" kind="negative" data-testid="epo-feedback" />
    );
    render(<FeedbackWithTheme />);
    expect(screen.getByText('Error:')).toBeInTheDocument();
  });

  test('is autohide', async () => {
    const FeedbackWithTheme = wrappedWithTheme(
      <Snackbar
        text="Here is a clear explanation of the message props: autohide duration = 100"
        autoHideDuration={100}
        kind="info"
        data-testid="epo-feedback"
      />
    );
    render(<FeedbackWithTheme />);

    expect(
      screen.getByText('Here is a clear explanation of the message props: autohide duration = 100')
    ).toBeInTheDocument();

    await waitForElementToBeRemoved(() => screen.queryByTestId('epo-feedback'));

    expect(screen.queryByTestId('epo-feedback')).not.toBeInTheDocument();
  });
});
