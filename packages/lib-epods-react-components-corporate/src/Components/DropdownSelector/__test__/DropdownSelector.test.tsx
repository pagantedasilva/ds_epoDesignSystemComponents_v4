import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import React from 'react';
import { DropdownSelector, DropdownSelectorOption } from '../';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('DropdownSelector component', () => {
  const onSelect = jest.fn();
  const DropdownSelectorComponentThemed = wrappedWithTheme(
    <DropdownSelector
      testId="epo-dropdownselector"
      value={[
        {
          label: 'Option 4',
          id: '4',
          closedDisplayValue: 'Option 4',
          selected: true,
        },
      ]}
      onSelect={onSelect}
    >
      <DropdownSelectorOption value="1">Option 1</DropdownSelectorOption>
      <DropdownSelectorOption value="2">Option 2</DropdownSelectorOption>
      <DropdownSelectorOption value="3">Option 3</DropdownSelectorOption>
      <DropdownSelectorOption value="4" selected>
        Option 4
      </DropdownSelectorOption>
    </DropdownSelector>
  );

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  xtest('has no a11y errors', async () => {
    const { container } = render(<DropdownSelectorComponentThemed />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { getByTestId } = render(<DropdownSelectorComponentThemed />);
    expect(getByTestId('epo-dropdownselector')).toMatchSnapshot();
    expect(screen.getByText('Option 4')).toBeInTheDocument();
  });

  test('renders the list of items', async () => {
    render(<DropdownSelectorComponentThemed />);
    await fireEvent.click(screen.getByText('Option 4'));
    await new Promise((r) => setTimeout(r, 100));
    expect(screen.getByText('Option 1')).toBeInTheDocument();
    expect(screen.getByText('Option 2')).toBeInTheDocument();
    expect(screen.getByText('Option 3')).toBeInTheDocument();
    expect(screen.getAllByText('Option 4').length).toBeGreaterThan(0);
  });

  test('lets the user select a value', async () => {
    render(<DropdownSelectorComponentThemed />);
    await fireEvent.click(screen.getByText('Option 4'));
    await new Promise((r) => setTimeout(r, 100));
    await fireEvent.click(screen.getByText('Option 2'));
    await new Promise((r) => setTimeout(r, 100));
    expect(onSelect).toHaveBeenCalledTimes(1);
  });

  test('with custom display values', async () => {
    const DropdownSelectorComponentCustom = wrappedWithTheme(
      <DropdownSelector
        value={[
          {
            label: 'Option 4',
            id: '4',
            closedDisplayValue: 'Opt 4',
            selected: true,
          },
        ]}
        onSelect={onSelect}
      >
        <DropdownSelectorOption value="1" closedDisplayValue="Opt 1">
          Option 1
        </DropdownSelectorOption>
        <DropdownSelectorOption value="2" closedDisplayValue="Opt 2">
          Option 2
        </DropdownSelectorOption>
        <DropdownSelectorOption value="3" closedDisplayValue="Opt 3">
          Option 3
        </DropdownSelectorOption>
        <DropdownSelectorOption value="4" closedDisplayValue="Opt 4" selected>
          Option 4
        </DropdownSelectorOption>
      </DropdownSelector>
    );
    render(<DropdownSelectorComponentCustom />);
    expect(screen.getByText('Opt 4')).toBeInTheDocument();
  });
});
