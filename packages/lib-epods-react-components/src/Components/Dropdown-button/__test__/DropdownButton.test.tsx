import React from 'react';
import { fireEvent, render, screen, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { DropdownButton } from '../';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('Dropdown button component', () => {
  const onItemSelect = jest.fn();
  const DropdownButtonWithThemeDefault = wrappedWithTheme(
    <DropdownButton
      data-testid="epo-dropdown-button"
      styleListContainer={{
        width: '300px',
      }}
      theme="primary"
      onItemSelect={onItemSelect}
      items={[{ label: 'Item One' }, { label: 'Item Two' }, { label: 'Item Three' }, { label: 'Item Four' }]}
    />
  );

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  xtest('has no a11y errors', async () => {
    const { container } = render(<DropdownButtonWithThemeDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    render(<DropdownButtonWithThemeDefault />);
    expect(screen.getByRole('button')).toHaveAttribute('theme', 'primary');
  });

  test('opens the list', async () => {
    const DropdownComponent = wrappedWithTheme(
      <DropdownButton
        data-testid="epo-dropdown-button"
        styleListContainer={{
          width: '300px',
        }}
        onItemSelect={onItemSelect}
        items={[{ label: 'Item One' }, { label: 'Item Two' }, { label: 'Item Three' }, { label: 'Item Four' }]}
      />
    );
    render(<DropdownComponent />);
    await fireEvent.click(screen.getByRole('button'));

    expect(screen.getByText('Item One')).toBeInTheDocument();
    expect(screen.getByText('Item Two')).toBeInTheDocument();
    expect(screen.getByText('Item Three')).toBeInTheDocument();
  });

  test('selects an item from the list', async () => {
    const DropdownComponent = wrappedWithTheme(
      <DropdownButton
        data-testid="epo-dropdown-button"
        styleListContainer={{
          width: '300px',
        }}
        onItemSelect={onItemSelect}
        items={[{ label: 'Item One' }, { label: 'Item Two' }, { label: 'Item Three' }, { label: 'Item Four' }]}
      />
    );
    render(<DropdownComponent />);
    await fireEvent.click(screen.getByRole('button'));
    await fireEvent.click(screen.getByText('Item Two'));
    expect(onItemSelect).toHaveBeenCalledTimes(1);
  });

  test('is rendered with base icons', () => {
    const { container } = render(<DropdownButtonWithThemeDefault />);
    expect(container.querySelector('.icon-keyboard_arrow_down')).toBeInTheDocument();
  });
});
