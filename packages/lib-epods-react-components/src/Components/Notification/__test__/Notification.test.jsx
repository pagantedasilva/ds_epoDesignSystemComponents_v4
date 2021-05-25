import React from 'react';
import { render, screen } from "@testing-library/react";

import { Notification } from "../";
import { wrappedWithTheme } from "../../../Utilities/test/test-utils";

const text = 'User communication coming from the system or from another user, i.e., inbox message';
const externalLink = { text: 'Take action', action: () => alert('click') };
const link = { text: 'Open page', url: 'javascript:void(0)' };

describe('Notification component', () => {
  test('is rendered', () => {
    const NotificationWithTheme = wrappedWithTheme(
        <Notification text={text} externalLink={externalLink} link={link} data-testid="epo-notification" />
      );

    render(<NotificationWithTheme />);
    expect(screen.getByTestId('epo-notification')).toHaveAttribute('text');
    expect(screen.getByTestId('epo-notification')).toHaveAttribute('externalLink');
    expect(screen.getByTestId('epo-notification')).toHaveAttribute('link');
    expect(screen.getByText(text)).toBeInTheDocument();
  });

  test('is positive by theme', () => {
    const NotificationWithTheme = wrappedWithTheme(
        <Notification theme="positive" text={text} externalLink={externalLink} link={link} data-testid="epo-notification" />
      );

    render(<NotificationWithTheme />);
    expect(screen.getByTestId('epo-notification')).toHaveAttribute('text');
    expect(screen.getByTestId('epo-notification')).toHaveAttribute('externalLink');
    expect(screen.getByTestId('epo-notification')).toHaveAttribute('link');
    expect(screen.getByText(text)).toBeInTheDocument();
    expect(screen.getByTestId('epo-notification')).toHaveAttribute('theme', 'positive');
  });

  test('is warning by theme', () => {
    const NotificationWithTheme = wrappedWithTheme(
        <Notification theme="positive" text={text} externalLink={externalLink} link={link} data-testid="epo-notification" />
      );

    render(<NotificationWithTheme />);
    expect(screen.getByTestId('epo-notification')).toHaveAttribute('text');
    expect(screen.getByTestId('epo-notification')).toHaveAttribute('externalLink');
    expect(screen.getByTestId('epo-notification')).toHaveAttribute('link');
    expect(screen.getByText(text)).toBeInTheDocument();
    expect(screen.getByTestId('epo-notification')).toHaveAttribute('theme', 'warning');
  });

  test('is negative by theme', () => {
    const NotificationWithTheme = wrappedWithTheme(
        <Notification theme="positive" text={text} externalLink={externalLink} link={link} data-testid="epo-notification" />
      );

    render(<NotificationWithTheme />);
    expect(screen.getByTestId('epo-notification')).toHaveAttribute('text');
    expect(screen.getByTestId('epo-notification')).toHaveAttribute('externalLink');
    expect(screen.getByTestId('epo-notification')).toHaveAttribute('link');
    expect(screen.getByText(text)).toBeInTheDocument();
    expect(screen.getByTestId('epo-notification')).toHaveAttribute('theme', 'negative');
  });

  test('is neutral by theme', () => {
    const NotificationWithTheme = wrappedWithTheme(
        <Notification theme="positive" text={text} externalLink={externalLink} link={link} data-testid="epo-notification" />
      );

    render(<NotificationWithTheme />);
    expect(screen.getByTestId('epo-notification')).toHaveAttribute('text');
    expect(screen.getByTestId('epo-notification')).toHaveAttribute('externalLink');
    expect(screen.getByTestId('epo-notification')).toHaveAttribute('link');
    expect(screen.getByText(text)).toBeInTheDocument();
    expect(screen.getByTestId('epo-notification')).toHaveAttribute('theme', 'neutral');
  });

  test('is text max length', () => {
    const NotificationWithTheme = wrappedWithTheme(
        <Notification theme="positive" text={'Max text length: 200 characters. If text length is more than 200 characters, the text will be cut. Lorem Ipsum is simply dummy text of the printing and typesetting industry.'} externalLink={externalLink} link={link} data-testid="epo-notification" />
      );

    render(<NotificationWithTheme />);
    expect(screen.getByTestId('epo-notification')).toHaveAttribute('text');
    expect(screen.getByTestId('epo-notification')).toHaveAttribute('externalLink');
    expect(screen.getByTestId('epo-notification')).toHaveAttribute('link');
    expect(screen.getByText(text)).not.toBeInTheDocument();
    expect(screen.getByTestId('epo-notification')).toHaveAttribute('theme', 'positive');

  });

  jest.setTimeout(1000);
  test('is autohide', async () => {
    const NotificationWithTheme = wrappedWithTheme(
        <Notification
			text={'Here is a clear explanation of the message props: autohide duration= 1000'}
			theme="positive"
			autoHideDuration={10000}
			externalLink={externalLink}
			link={link}
            data-testid="epo-notification"
		/>
      );

    render(<NotificationWithTheme />);
    expect(screen.getByTestId('epo-notification')).toHaveAttribute('text');
    expect(screen.getByTestId('epo-notification')).toHaveAttribute('externalLink');
    expect(screen.getByTestId('epo-notification')).toHaveAttribute('link');
    expect(screen.getByText('Here is a clear explanation of the message props: autohide duration= 1000')).toBeInTheDocument();
    expect(screen.getByTestId('epo-notification')).toHaveAttribute('theme', 'positive');
    await new Promise((r) => setTimeout(r, 1000));
    expect(screen.getByTestId('epo-notification')).not.toBeInTheDocument();
  });
  
})