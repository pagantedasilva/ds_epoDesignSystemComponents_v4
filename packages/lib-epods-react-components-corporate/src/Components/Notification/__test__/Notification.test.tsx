import { cleanup, render, screen, waitFor } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import React from 'react';

import { Notification } from '..';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { NotificationType } from '../types';

const IconMap: Record<NotificationType, string> = {
  error: 'error',
  information: 'info',
  message: 'chat',
  warning: 'warning',
};

const text = 'Communication coming from the system or from another user, i.e., inbox message';
const link = { text: 'Open page', url: 'http://www.test.com' };

describe('Notification component', () => {
  const NotificationWithThemeDefault = wrappedWithTheme(
    <Notification link={link} data-testid="epo-notification">
      {text}
    </Notification>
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
    expect(screen.getByText(link.text)).toBeInTheDocument();
  });

  test('has autohide', async () => {
    const NotificationWithTheme = wrappedWithTheme(
      <Notification type="information" autoHideDuration={100} link={link} data-testid="epo-notification">
        Here is a clear explanation of the message props: autohide duration = 100
      </Notification>
    );

    render(<NotificationWithTheme />);
    expect(
      screen.getByText('Here is a clear explanation of the message props: autohide duration = 100')
    ).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.queryByTestId('epo-notification')).not.toBeInTheDocument();
    });
  });

  test('renders custom action button', () => {
    const customActionText = 'Custom action';

    const NotificationComponent = wrappedWithTheme(
      <Notification link={{ text: customActionText }}>{text}</Notification>
    );

    render(<NotificationComponent />);

    expect(screen.getByText(customActionText)).toBeInTheDocument();
  });

  test.each(['message', 'information', 'warning', 'error'] as NotificationType[])(
    'renders icons correctly based on the type: %s',
    (type) => {
      const NotificationComponent = wrappedWithTheme(
        <Notification type={type} showIcon>
          {text}
        </Notification>
      );

      render(<NotificationComponent />);

      expect(screen.getByTestId(`${IconMap[type]}-icon`)).toBeInTheDocument();
    }
  );
});
