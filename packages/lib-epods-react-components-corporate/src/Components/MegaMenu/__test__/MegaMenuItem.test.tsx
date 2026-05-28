/**
 * @jest-environment jsdom
 */
// MegaMenuItem.test.tsx
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import MegaMenuItem from '../Components/MegaMenuItem';
import MegaMenuItemLabel from '../Components/MegaMenuItemLabel';
import { listItemStyling } from '../styles';

jest.mock('../Components/MegaMenuItemLabel', () => jest.fn(() => <div data-testid="label">Label</div>));

describe('MegaMenuItem', () => {
  test('Renders without errors', () => {
    render(<MegaMenuItem id="1" label="Test" />);
    expect(screen.getByRole('listitem')).toBeInTheDocument();
  });

  test('Renders MegaMenuItemLabel if reactNode is missing', () => {
    render(<MegaMenuItem id="1" label="Test" />);
    expect(screen.getByTestId('label')).toBeInTheDocument();
  });

  test('Renders reactNode if exist', () => {
    render(<MegaMenuItem id="1" label="Test" reactNode={<div data-testid="custom">Custom</div>} />);
    expect(screen.getByTestId('custom')).toBeInTheDocument();
  });

  test('Call onClick when click on label', () => {
    const onClick = jest.fn();
    (MegaMenuItemLabel as unknown as jest.Mock).mockImplementation(({ onClick }) => (
      <button data-testid="label-btn" onClick={onClick}>
        L
      </button>
    ));

    render(<MegaMenuItem id="1" label="Test" onClick={onClick} />);
    fireEvent.click(screen.getByTestId('label-btn'));

    expect(onClick).toHaveBeenCalledTimes(1);
  });
});

describe('listItemStyling', () => {
  test('returns backgroundColor when isActive = true', () => {
    const style = listItemStyling(true);
    expect(style.backgroundColor).toBe('var(--epods--color-bg-megamenu-hover)');
  });

  test('returns undefined backgroundColor when isActive = false', () => {
    const style = listItemStyling(false);
    expect(style.backgroundColor).toBeUndefined();
  });
});
