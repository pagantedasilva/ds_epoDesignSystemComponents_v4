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
    <Feedback text={text} title={title} link={link} kind="info" data-testid="epo-feedback" />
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

  [
    { _icon: 'info-icon', text: 'Information:', kind: 'info' },
    { _icon: 'check_circle-icon', text: 'Success:', kind: 'positive' },
    { _icon: 'warning-icon', text: 'Warning:', kind: 'warning' },
    { _icon: 'feedback_error-icon', text: 'Error:', kind: 'negative' },
  ].forEach(({ _icon, text, kind }) => {
    test(`is kind of ${kind}`, async () => {
      const FeedbackWithTheme = wrappedWithTheme(
        <Feedback text="Feedback message" kind={kind as KindType} data-testid="epo-feedback" />
      );
      render(<FeedbackWithTheme />);
      expect(screen.getByText(text)).toBeInTheDocument();
    });
  });

  test('is autohide', async () => {
    const FeedbackWithTheme = wrappedWithTheme(
      <Feedback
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
    await waitFor(() => {
      expect(screen.queryByTestId('epo-feedback')).not.toBeInTheDocument();
    });
  });
});
