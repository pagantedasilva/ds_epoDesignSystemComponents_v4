import React from 'react';
import { render, screen } from "@testing-library/react";

import { Feedback } from "../";
import { wrappedWithTheme } from "../../../Utilities/test/test-utils";

describe('Feedback component', () => {
  test('is rendered', () => {
    const FeedbackWithTheme = wrappedWithTheme(
        <Feedback text={'Feedback message'} kind="info" data-testid="epo-feedback" />
      );

      render(<FeedbackWithTheme />);
      expect(screen.getByText('Feedback message')).toBeInTheDocument();
      expect(screen.getByTestId('epo-feedback')).toHaveAttribute('kind', 'info');
  });

  test('is kind of positive', () => {
    const FeedbackWithTheme = wrappedWithTheme(
        <Feedback text={'Feedback message'} kind="positive" data-testid="epo-feedback" />
      );

    render(<FeedbackWithTheme />);
    expect(screen.getByText('Feedback message')).toBeInTheDocument();
    expect(screen.getByTestId('epo-feedback')).toHaveAttribute('kind', 'positive');
  });

  test('is kind of warning', () => {
    const FeedbackWithTheme = wrappedWithTheme(
        <Feedback text={'Feedback message'} kind="warning" data-testid="epo-feedback" />
      );

    render(<FeedbackWithTheme />);
    expect(screen.getByText('Feedback message')).toBeInTheDocument();
    expect(screen.getByTestId('epo-feedback')).toHaveAttribute('kind', 'warning');
  });

  test('is kind of negative', () => {
    const FeedbackWithTheme = wrappedWithTheme(
        <Feedback text={'Feedback message'} kind="negative" data-testid="epo-feedback" />
      );

    render(<FeedbackWithTheme />);
    expect(screen.getByText('Feedback message')).toBeInTheDocument();
    expect(screen.getByTestId('epo-feedback')).toHaveAttribute('kind', 'negative');
  });

  test('is autohide', async () => {
    jest.setTimeout(1000);
    const FeedbackWithTheme = wrappedWithTheme(
        <Feedback
          text={'Here is a clear explanation of the message props: autohide duration= 1000'}
          autoHideDuration={1000}
          kind="info"
          data-testid="epo-feedback"
        />
      );

    render(<FeedbackWithTheme />);
    expect(screen.getByText('Here is a clear explanation of the message props: autohide duration= 1000')).toBeInTheDocument();
    expect(screen.getByTestId('epo-feedback')).toHaveAttribute('kind', 'info');
    await new Promise((r) => setTimeout(r, 1000));
    expect(screen.getByTestId('epo-feedback')).not.toBeInTheDocument();
  });

  test('to have a tooltip', () => {
    const FeedbackWithTheme = wrappedWithTheme(
        <Feedback text={'Feedback message'} kind="info" data-testid="epo-feedback" />
      );

    render(<FeedbackWithTheme />);
    expect(screen.getByText('Feedback message')).toBeInTheDocument();
    expect(screen.getByTestId('epo-feedback')).toHaveAttribute('kind', 'negative');
    expect(screen.getByTestId('epo-feedback')).toHaveAttribute('tooltip');
  });
})
