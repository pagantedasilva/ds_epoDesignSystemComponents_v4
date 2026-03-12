import { render, screen, fireEvent } from '@testing-library/react';
import { TableOfContents } from '../';
import { TreeNode } from '../types';
import React from 'react';

const items: TreeNode[] = [
  {
    id: '1',
    label: 'Parent',
    url: '/parent',
    children: [
      {
        id: '1-1',
        label: 'Child',
        url: '/child',
      },
    ],
  },
  {
    id: '2',
    label: 'Second',
    url: '/second',
  },
];

const setup = (props = {}) => {
  const defaultProps = {
    items,
    onNavigate: jest.fn(),
    activeElementId: undefined,
  };

  return render(<TableOfContents {...defaultProps} {...props} />);
};

describe('TableOfContents', () => {
  test('renders root items', () => {
    setup();

    expect(screen.getByText('Parent')).toBeInTheDocument();
    expect(screen.getByText('Second')).toBeInTheDocument();
  });

  test('does not render collapsed children initially', () => {
    setup();

    expect(screen.queryByText('Child')).not.toBeInTheDocument();
  });

  test('expands node when toggle clicked', () => {
    setup();

    const toggle = screen.getByText('Parent').parentElement?.querySelector('div');

    fireEvent.click(toggle!);

    expect(screen.getByText('Child')).toBeInTheDocument();
  });

  test('calls onNavigate when item clicked', () => {
    const onNavigate = jest.fn();

    setup({ onNavigate });

    fireEvent.click(screen.getByText('Second'));

    expect(onNavigate).toHaveBeenCalled();
  });

  test('expands path when activeElementId provided', () => {
    setup({ activeElementId: '1-1' });

    expect(screen.getByText('Child')).toBeInTheDocument();
  });
});
