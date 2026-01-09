import { cleanup, render, screen, fireEvent } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import React from 'react';
import { Filter } from '../index';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { version } from '../../../meta-data.json';
import { Datepicker } from '@epo/epods-react-components/lib/Components/Datepicker';

describe('Filter component', () => {
  const FilterWithThemeDefault = wrappedWithTheme(
    <Filter
      items={[
        { id: '1', label: 'Item 1' },
        { id: '2', label: 'Item 2' },
      ]}
      type="multi-level"
    />
  );

  afterEach(cleanup);

  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<FilterWithThemeDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { container } = render(<FilterWithThemeDefault />);
    expect(container.firstChild).toMatchSnapshot();
  });

  test('renders filter button with correct text', () => {
    render(<FilterWithThemeDefault />);
    expect(screen.getByText('Filter')).toBeInTheDocument();
  });

  (['multi-level', 'radio'] as const).forEach((type) => {
    test(`shows selected items badge for ${type} type`, () => {
      const FilterWithBadge = wrappedWithTheme(
        <Filter
          items={[
            { id: '1', label: 'Item 1', checked: true },
            { id: '2', label: 'Item 2', checked: type === 'multi-level' ? true : false },
            { id: '3', label: 'Item 3', checked: false },
          ]}
          type={type}
        />
      );

      const { container } = render(<FilterWithBadge />);
      expect(container.querySelector(`[data-epo="epo-badge-${version}"]`)).toBeInTheDocument();
      expect(screen.getByText(type === 'multi-level' ? '2' : '1')).toBeInTheDocument();
    });
  });

  test('renders date picker items when provided', () => {
    const datePickerItems = [
      { id: 'start', label: 'Start Date' },
      { id: 'end', label: 'End Date' },
    ];

    const FilterWithDatePicker = wrappedWithTheme(
      <Filter
        items={[
          {
            id: 2,
            checked: false,
          },
        ]}
        type="radio"
      >
        {datePickerItems.map(({ id, label }) => (
          <div key={id}>
            {label}
            <Datepicker />
          </div>
        ))}
      </Filter>
    );
    render(<FilterWithDatePicker />);

    fireEvent.click(screen.getByText('Filter'));
    expect(screen.getByText('Start Date')).toBeInTheDocument();
    expect(screen.getByText('End Date')).toBeInTheDocument();
  });

  test('shows select all link for multi-level type', () => {
    const FilterMultiLevel = wrappedWithTheme(
      <Filter
        items={[
          { id: '1', label: 'Item 1' },
          { id: '2', label: 'Item 2' },
        ]}
        type="multi-level"
        data-testid="epo-filter"
      />
    );
    render(<FilterMultiLevel />);

    fireEvent.click(screen.getByText('Filter'));
    expect(screen.getByText('Select all')).toBeInTheDocument();
  });

  test('renders action buttons', () => {
    render(<FilterWithThemeDefault />);

    fireEvent.click(screen.getByText('Filter'));
    expect(screen.getByText('Reset Filter')).toBeInTheDocument();
    expect(screen.getByText('Save')).toBeInTheDocument();
  });

  test('correctly focuses parent item with sub-item elements', () => {
    const FilterSubItems = wrappedWithTheme(
      <Filter
        items={[
          {
            id: 1,
            label: 'Item 1',
            subItems: [
              {
                id: 11,
                label: 'Item 11',
              },
            ],
          },
          {
            id: 2,
            label: 'Item 2',
          },
        ]}
        type="multi-level"
      />
    );

    render(<FilterSubItems />);

    fireEvent.click(screen.getByText('Filter'));

    const buttons = screen.getAllByRole('button');

    const firstItem = buttons.find((item) => item.contains(screen.getByText('Item 1')));

    if (firstItem) {
      fireEvent.mouseOver(firstItem);
    }

    expect(firstItem).toHaveFocus();
  });

  test('correctly focuses sub-item inside of the parent element', () => {
    const FilterSubItems = wrappedWithTheme(
      <Filter
        items={[
          {
            id: 1,
            label: 'Item 1',
            subItems: [
              {
                id: 11,
                label: 'Item 11',
              },
            ],
          },
          {
            id: 2,
            label: 'Item 2',
          },
        ]}
        type="multi-level"
      />
    );

    render(<FilterSubItems />);

    fireEvent.click(screen.getByText('Filter'));

    const listButtons = screen.getAllByRole('button');

    const firstItem = listButtons.find((item) => item.contains(screen.getByText('Item 1')));

    if (firstItem) {
      fireEvent.click(firstItem);
    }

    const subItemButtons = screen.getAllByRole('button').filter((item) => item.parentNode !== firstItem);

    const firstLabelItem = subItemButtons.find((item) => item.contains(screen.getByText('Item 11')));

    if (firstLabelItem) {
      fireEvent.mouseOver(firstLabelItem);
    }

    const checkboxItem = firstLabelItem?.querySelector('[tabindex="0"]');

    expect(checkboxItem).toHaveFocus();
  });
});
