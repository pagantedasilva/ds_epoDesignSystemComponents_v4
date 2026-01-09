import React from 'react';
import { render, screen, cleanup, waitFor } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { act } from 'react-dom/test-utils';
import { Notification } from '..';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

const text = 'User communication coming from the system or from another user, i.e., inbox message';
const externalLink = { text: 'Take action', action: () => alert('click') };
const link = { text: 'Open page', url: 'http://www.test.com' };

describe('Notification component', () => {
  const NotificationWithThemeDefault = wrappedWithTheme(
    <Notification text={text} externalLink={externalLink} link={link} data-testid="epo-notification" />
  );

  afterEach(cleanup);

  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<NotificationWithThemeDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    render(<NotificationWithThemeDefault />);
    expect(screen.getByText(text)).toBeInTheDocument();
    expect(screen.getByText(externalLink.text)).toBeInTheDocument();
    expect(screen.getByText(link.text)).toBeInTheDocument();
  });

  test('has text max length of 200 characters', () => {
    const longText =
      '01234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012hundredOVERFLOW';
    const NotificationWithTheme = wrappedWithTheme(
      <Notification
        theme="positive"
        text={longText}
        externalLink={externalLink}
        link={link}
        data-testid="epo-notification"
      />
    );

    render(<NotificationWithTheme />);
    expect(screen.queryByText(longText)).not.toBeInTheDocument();
  });

  test('has autohide', async () => {
    const NotificationWithTheme = wrappedWithTheme(
      <Notification
        text={'Here is a clear explanation of the message props: autohide duration = 100'}
        theme="positive"
        autoHideDuration={100}
        externalLink={externalLink}
        link={link}
        data-testid="epo-notification"
      />
    );

    render(<NotificationWithTheme />);
    expect(
      screen.getByText('Here is a clear explanation of the message props: autohide duration = 100')
    ).toBeInTheDocument();

    await act(async () => {
      waitFor(() => {
        expect(screen.queryByTestId('epo-notification')).not.toBeInTheDocument();
      });
    });
  });

  test('renders custom icon component', () => {
    const testId = 'epo-custom-icon';
    const NotificationWithTheme = wrappedWithTheme(
      <Notification
        text="Here is a clear explanation of the message props: autohide duration = 100"
        theme="positive"
        autoHideDuration={100}
        externalLink={externalLink}
        link={link}
        showIcon
        data-testid="epo-notification"
        __internal={{
          customIcon: () => <div data-testid={testId}>custom icon</div>,
        }}
      />
    );

    render(<NotificationWithTheme />);

    expect(screen.getByTestId(testId)).toBeInTheDocument();
  });
});
