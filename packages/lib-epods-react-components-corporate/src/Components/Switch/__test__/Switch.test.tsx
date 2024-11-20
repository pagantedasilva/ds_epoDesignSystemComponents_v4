import React from 'react';
import { render, getByLabelText, cleanup } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, toHaveNoViolations } from 'jest-axe';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Switch } from '..';

const DefaultSwitch = (props: any) => {
  const [isChecked, setChecked] = React.useState(false);
  return (
    <Switch checked={isChecked} onChange={(e: any) => setChecked(e.target.checked)} data-testid={props['data-testid']}>
      Switch label
    </Switch>
  );
};

describe('Switch component', () => {
  const SwitchWithThemeDefault = wrappedWithTheme(<Switch data-testid="epo-switch">Switch label</Switch>);

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<SwitchWithThemeDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { getByTestId } = render(<SwitchWithThemeDefault />);
    expect(getByTestId('epo-switch')).toMatchSnapshot();
  });

  test('is rendered in disabled mode', () => {
    const SwitchDisabledWithTheme = wrappedWithTheme(
      <Switch data-testid="epo-switch-disabled" disabled>
        Switch label
      </Switch>
    );
    const { getByTestId } = render(<SwitchDisabledWithTheme />);
    expect(getByTestId('epo-switch-disabled')).toMatchSnapshot();
  });

  test('is rendered with default state (off) then user clicks and check the state (on)', () => {
    const SwitchStateWithTheme = wrappedWithTheme(<DefaultSwitch data-testid="epo-switch-state" />);
    const { getByTestId } = render(<SwitchStateWithTheme />);
    const switchTest = getByTestId('epo-switch-state');

    expect(getByLabelText(switchTest, 'toggle')).toHaveAttribute('aria-checked', 'false');
    userEvent.click(switchTest);
    expect(getByLabelText(switchTest, 'toggle')).toHaveAttribute('aria-checked', 'true');
  });
});
