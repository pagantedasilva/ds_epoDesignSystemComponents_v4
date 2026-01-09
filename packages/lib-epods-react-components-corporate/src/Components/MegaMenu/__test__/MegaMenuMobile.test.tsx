import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import MobileMegaMenu from '../Components/Mobile';
import { itemsLevel3 } from '../storybook/mockData';

jest.mock('../Components/MegaMenuItem', () => (props: any) => (
  <li data-testid="menu-item" onClick={props.onClick}>
    {props.label}
  </li>
));

jest.mock('../Components/MegaMenuBackButton', () => (props: any) => (
  <button data-testid="back-btn" onClick={props.onClick}>
    {props.label}
  </button>
));

describe('MobileMegaMenu', () => {
  test('renders heading when provided', () => {
    render(<MobileMegaMenu heading="Menu" items={itemsLevel3} />);
    expect(screen.getByText('Menu')).toBeInTheDocument();
  });

  test('renders root-level items', () => {
    render(<MobileMegaMenu items={itemsLevel3} />);
    const items = screen.getAllByTestId('menu-item');
    expect(items).toHaveLength(itemsLevel3.length);
  });

  test('opens sub-level when clicking an item with subItems', () => {
    render(<MobileMegaMenu items={itemsLevel3} />);

    // click the first root item which has subItems
    fireEvent.click(screen.getByText('Technical Information'));

    // now expect to see its subItems instead of root items
    expect(screen.getByText('Technical Information Overview')).toBeInTheDocument();
    expect(screen.getByText('Espacenet - patent search')).toBeInTheDocument();
  });

  test('navigates back to previous level when clicking Back', () => {
    render(<MobileMegaMenu items={itemsLevel3} />);

    // open first sub-level
    fireEvent.click(screen.getByText('Technical Information'));
    expect(screen.getByText('Technical Information Overview')).toBeInTheDocument();

    // go back
    fireEvent.click(screen.getByTestId('back-btn'));

    // root-level visible again
    expect(screen.getByText('Legal information')).toBeInTheDocument();
  });

  test('calls onRootBackClick when Back is pressed at root level', () => {
    const onRootBackClick = jest.fn();

    render(<MobileMegaMenu items={itemsLevel3} onRootBackClick={onRootBackClick} />);

    fireEvent.click(screen.getByTestId('back-btn'));

    expect(onRootBackClick).toHaveBeenCalledTimes(1);
  });
});
