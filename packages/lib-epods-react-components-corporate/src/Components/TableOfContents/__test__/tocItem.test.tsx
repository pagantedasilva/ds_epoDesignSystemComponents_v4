import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { ListItem } from '../components/ListItem';
import type { FlatNode } from '../types';

const baseNode: FlatNode = {
  id: '1',
  label: 'Test node',
  level: 1,
  url: '/test',
  parentId: null,
  hasChildren: false,
};

const setup = (props = {}) => {
  const defaultProps = {
    node: baseNode,
    isFocused: false,
    isExpanded: false,
    onKeyDown: jest.fn(),
    onNavigate: jest.fn(),
    onToggle: jest.fn(),
    setFocusedId: jest.fn(),
    isTabbable: true,
  };

  return render(<ListItem {...defaultProps} {...props} />);
};

describe('ListItem', () => {
  test('renders node label', () => {
    setup();
    expect(screen.getByText('Test node')).toBeInTheDocument();
  });

  test('calls onNavigate on link click', () => {
    const onNavigate = jest.fn();

    setup({ onNavigate });

    fireEvent.click(screen.getByText('Test node'));

    expect(onNavigate).toHaveBeenCalledWith(baseNode);
  });

  test('calls setFocusedId on link click', () => {
    const setFocusedId = jest.fn();

    setup({ setFocusedId });

    fireEvent.click(screen.getByText('Test node'));

    expect(setFocusedId).toHaveBeenCalledWith(baseNode.id);
  });

  test('calls onToggle when toggle icon clicked', () => {
    const onToggle = jest.fn();

    setup({
      node: { ...baseNode, hasChildren: true },
      onToggle,
    });

    const toggle = screen.getByRole('treeitem').querySelector('i');

    fireEvent.click(toggle!);

    expect(onToggle).toHaveBeenCalled();
  });

  test('pressing Enter triggers link click', () => {
    const onNavigate = jest.fn();

    setup({ onNavigate });

    const item = screen.getByRole('treeitem').firstChild as HTMLElement;

    fireEvent.keyDown(item, { key: 'Enter' });

    expect(onNavigate).toHaveBeenCalled();
  });

  test('sets correct aria attributes', () => {
    setup({ isFocused: true });

    const treeItem = screen.getByRole('treeitem');

    expect(treeItem).toHaveAttribute('aria-selected', 'true');
    expect(treeItem).toHaveAttribute('aria-level', '1');
  });

  test('sets tabIndex correctly', () => {
    setup({ isTabbable: true });

    const item = screen.getByRole('treeitem').firstChild as HTMLElement;

    expect(item).toHaveAttribute('tabindex', '0');
  });
});
