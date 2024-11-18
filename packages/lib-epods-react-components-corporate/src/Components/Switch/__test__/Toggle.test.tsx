import React from 'react';
import { render, fireEvent, getByLabelText, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Toggle } from '../';

const DefaultToggle = (props: any) => {
  const [isChecked, setChecked] = React.useState(false);
  return (
    <Toggle checked={isChecked} onChange={(e: any) => setChecked(e.target.checked)} data-testid={props['data-testid']}>
      Toggle label
    </Toggle>
  );
};

describe('Toggle component', () => {
  const ToggleWithThemeDefault = wrappedWithTheme(<Toggle data-testid="epo-toggle">Toggle label</Toggle>);

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<ToggleWithThemeDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { getByTestId } = render(<ToggleWithThemeDefault />);
    expect(getByTestId('epo-toggle')).toMatchSnapshot();
  });

  test('is rendered in disabled mode', () => {
    const ToggleDisabledWithTheme = wrappedWithTheme(
      <Toggle data-testid="epo-toggle-disabled" disabled>
        Toggle label
      </Toggle>
    );
    const { getByTestId } = render(<ToggleDisabledWithTheme />);
    expect(getByTestId('epo-toggle-disabled')).toMatchSnapshot();
  });

  test('is rendered with default state (off) then user clicks and check the state (on)', () => {
    const ToggleStateWithTheme = wrappedWithTheme(<DefaultToggle data-testid="epo-toggle-state" />);
    const { getByTestId } = render(<ToggleStateWithTheme />);
    const toggle = getByTestId('epo-toggle-state');

    expect(getByLabelText(toggle, 'toggle')).toHaveAttribute('aria-checked', 'false');
    fireEvent.click(toggle);
    expect(getByLabelText(toggle, 'toggle')).toHaveAttribute('aria-checked', 'true');
  });
});
