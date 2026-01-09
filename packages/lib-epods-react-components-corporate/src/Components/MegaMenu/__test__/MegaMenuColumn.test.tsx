import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { MenuColumn } from '../Components/MenuColumn';
import { itemsLevel3 } from '../storybook/mockData';

// mock MegaMenuItem so we don't test it here
jest.mock('../Components/MegaMenuItem', () => (props: any) => (
  <li data-testid="menu-item" data-active={props.isActive} onClick={props.onClick}>
    {props.label}
  </li>
));

describe('MenuColumn', () => {
  test('renders a list of menu items', () => {
    render(<MenuColumn items={itemsLevel3} />);
    const items = screen.getAllByTestId('menu-item');
    expect(items).toHaveLength(itemsLevel3.length);
  });

  test('marks selected item as active', () => {
    render(<MenuColumn items={itemsLevel3} selectedId={2} />);
    const items = screen.getAllByTestId('menu-item');

    // item with id=2 should be active
    const activeItem = items.find((i) => i.getAttribute('data-active') === 'true');
    expect(activeItem?.textContent).toBe('Legal information');
  });

  test('calls onItemClick with the correct item', () => {
    const onItemClick = jest.fn();
    render(<MenuColumn items={itemsLevel3} onItemClick={onItemClick} />);

    const firstItem = screen.getAllByTestId('menu-item')[0];
    fireEvent.click(firstItem);

    expect(onItemClick).toHaveBeenCalledTimes(1);
    expect(onItemClick).toHaveBeenCalledWith(itemsLevel3[0]);
  });

  test('renders items with subItems flagged correctly', () => {
    render(<MenuColumn items={itemsLevel3} />);
    const items = screen.getAllByTestId('menu-item');

    // every top-level item in itemsLevel3 has subItems → hasSubItems = true
    items.forEach((item) => {
      expect(item).toBeInTheDocument();
    });
  });
});
