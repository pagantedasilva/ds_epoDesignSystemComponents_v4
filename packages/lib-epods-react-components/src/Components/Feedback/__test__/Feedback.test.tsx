import React from 'react';
import { render, screen, cleanup, waitFor } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { Feedback } from '..';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { KindType } from 'baseui/toast';

const text = 'Feedback component body text prop text';
const title = 'Feedback component body title prop text';
const link = { text: 'Open page', url: 'http://www.test.com' };

describe('Feedback component', () => {
  const FeedbackWithThemeDefault = wrappedWithTheme(
    <Feedback text={text} title={title} link={link} theme="info" data-testid="epo-feedback" />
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

  describe('predefined title via `theme` prop', () => {
    [
      { _icon: 'info-icon', expectedTitle: 'Information:', theme: 'info' },
      { _icon: 'check_circle-icon', expectedTitle: 'Success:', theme: 'positive' },
      { _icon: 'warning-icon', expectedTitle: 'Warning:', theme: 'warning' },
      { _icon: 'feedback_error-icon', expectedTitle: 'Error:', theme: 'negative' },
    ].forEach(({ expectedTitle, theme }) => {
      test(`theme="${theme}" applies the predefined title "${expectedTitle}"`, () => {
        const FeedbackWithTheme = wrappedWithTheme(
          <Feedback text="Feedback message" theme={theme as KindType} data-testid="epo-feedback" />
        );
        render(<FeedbackWithTheme />);
        expect(screen.getByText(expectedTitle)).toBeInTheDocument();
      });
    });
  });

  describe('predefined title via deprecated `kind` prop (backward compatibility)', () => {
    [
      { expectedTitle: 'Information:', kind: 'info' },
      { expectedTitle: 'Success:', kind: 'positive' },
      { expectedTitle: 'Warning:', kind: 'warning' },
      { expectedTitle: 'Error:', kind: 'negative' },
    ].forEach(({ expectedTitle, kind }) => {
      test(`kind="${kind}" still applies the predefined title "${expectedTitle}"`, () => {
        const FeedbackWithTheme = wrappedWithTheme(
          <Feedback text="Feedback message" kind={kind as KindType} data-testid="epo-feedback" />
        );
        render(<FeedbackWithTheme />);
        expect(screen.getByText(expectedTitle)).toBeInTheDocument();
      });
    });
  });

  test('`theme` takes precedence over deprecated `kind`', () => {
    const FeedbackWithTheme = wrappedWithTheme(
      <Feedback text="Feedback message" kind="info" theme="warning" data-testid="epo-feedback" />
    );
    render(<FeedbackWithTheme />);
    expect(screen.getByText('Warning:')).toBeInTheDocument();
    expect(screen.queryByText('Information:')).not.toBeInTheDocument();
  });

  test('is autohide', async () => {
    const FeedbackWithTheme = wrappedWithTheme(
      <Feedback
        text="Here is a clear explanation of the message props: autohide duration = 100"
        autoHideDuration={100}
        theme="info"
        data-testid="epo-feedback"
      />
    );
    render(<FeedbackWithTheme />);

    expect(
      screen.getByText('Here is a clear explanation of the message props: autohide duration = 100')
    ).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.queryByTestId('epo-feedback')).not.toBeInTheDocument();
    });
  });
});
