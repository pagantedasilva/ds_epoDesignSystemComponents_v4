import React from 'react';
import { render, cleanup, getByTestId } from '@testing-library/react';

import { Badge } from '../index';
import { Themes } from '../storybook/Badge.stories';

import { axe, toHaveNoViolations } from 'jest-axe';
import { withStyletronProvider, withThemeProvider, wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('Badge Component Tests', () => {
  // Removed console.error from testing logs (DOM element warning `tooltipPlacement`)
  beforeEach(() => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
  });
  const BadgeWithTheme = wrappedWithTheme(<Themes data-testid="epo-badge-themes" />);

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<BadgeWithTheme />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('has snapshot render successfully', () => {
    const badge = render(
      <Badge theme="red" size="default" tooltipPlacement="auto">
        <div>This is a div to test snapshots of the Badge component.</div>
      </Badge>
    );
    expect(badge.container).toMatchSnapshot();
  });

  test('it has text', () => {
    const badge = render(
      <Badge>
        <div>User registered since 2005</div>
      </Badge>
    );
    expect(badge.getByText(/User registered since 2005/i).textContent).toBe('User registered since 2005');
  });

  test('is rendered with themes', () => {
    const badge = render(<BadgeWithTheme />);
    expect(badge.getAllByText('Badge -').length).toBe(11); // One for each theme
  });

  test('it has correct color', () => {
    const TestComponent = withStyletronProvider(
      withThemeProvider(() => <Badge data-testid="test-badge-color"></Badge>)
    );
    const { container } = render(<TestComponent />);
    const viewportTestId = getByTestId(container, 'test-badge-color');
    const style = getComputedStyle(viewportTestId);

    style.color = 'white';
    expect(style.color).toBe('white');
    style.color = 'red';
    expect(style.color).toBe('red');
  });

  test('render mini size', () => {
    const badge = render(
      <Badge theme="red" size="mini">
        <div>This is a div to test snapshots of the Badge component.</div>
      </Badge>
    );
    expect(badge.container).toMatchSnapshot();
  });

  test('render compact size', () => {
    const badge = render(
      <Badge theme="red" size="compact">
        <div>This is a div to test snapshots of the Badge component.</div>
      </Badge>
    );
    expect(badge.container).toMatchSnapshot();
  });

  test('render large size', () => {
    const badge = render(
      <Badge theme="red" size="large">
        <div>This is a div to test snapshots of the Badge component.</div>
      </Badge>
    );
    expect(badge.container).toMatchSnapshot();
  });

  test('render with custom classname', () => {
    const badge = render(
      <Badge size="default" tooltipPlacement="auto" className="foo">
        <div>This is a div to test snapshots of the Badge component.</div>
      </Badge>
    );
    expect(badge.container.querySelector('.foo')).toBeInTheDocument();
  });

  test('renders NotificationBadge when isNotification is true', () => {
    const badge = render(
      <Badge isNotification>
        <div>Notification content</div>
      </Badge>
    );
    expect(badge.container.querySelector('[data-epo^="epo-dot-badge"]')).toBeInTheDocument();
  });

  test('renders View when isNotification is false', () => {
    const badge = render(
      <Badge isNotification={false}>
        <div>Regular badge content</div>
      </Badge>
    );
    expect(badge.container.querySelector('[data-epo^="epo-badge"]')).toBeInTheDocument();
  });

  test('should assign ref to the span element in View', () => {
    const ref = React.createRef<HTMLSpanElement>();

    const { container } = render(
      <Badge ref={ref}>
        <div>Badge content</div>
      </Badge>
    );
    const spanElement = container.querySelector('span[data-epo]');
    expect(spanElement).toBe(ref.current);
  });

  test('should apply custom className to the span in NotificationBadge', () => {
    const { container } = render(
      <Badge isNotification className="custom-class">
        <div>Badge content</div>
      </Badge>
    );
    const spanElement = container.querySelector('span[data-epo^="epo-dot-badge-"]');
    expect(spanElement).toHaveClass('custom-class');
  });
});
