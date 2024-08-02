import { cleanup, render } from '@testing-library/react';
import React from 'react';

import { CalendarBadge, CalendarBadgeDay, CalendarBadgeMonth } from '../index';

import { axe, toHaveNoViolations } from 'jest-axe';

describe('Badge Component Tests', () => {
  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<CalendarBadge />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('has snapshot render successfully', () => {
    const calendarBadge = render(
      <CalendarBadge>
        <CalendarBadgeMonth>Jan</CalendarBadgeMonth>
        <CalendarBadgeDay>30</CalendarBadgeDay>
      </CalendarBadge>
    );
    expect(calendarBadge.getByText(/Jan/i).textContent).toBe('Jan');
    expect(calendarBadge.getByText(/30/i).textContent).toBe('30');
    expect(calendarBadge.container).toMatchSnapshot();
  });
});
