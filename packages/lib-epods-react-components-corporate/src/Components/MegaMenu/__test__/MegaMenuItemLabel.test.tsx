import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import MegaMenuItemLabel from '../Components/MegaMenuItemLabel';

jest.mock('@epo/epods-react-components/lib/Components/Icon', () => ({
  MIcon: ({ icon }: any) => <div data-testid="icon">{icon}</div>,
}));

describe('MegaMenuItemLabel', () => {
  test('Render <a> when hasSubItems = false and link = true', () => {
    render(<MegaMenuItemLabel label="Test" link="/test" hasSubItems={false} />);

    const link = screen.getByRole('link', { name: 'Test' });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute('href', '/test');
  });

  test('Render <button> when hasSubItems = true', () => {
    render(<MegaMenuItemLabel label="Btn" hasSubItems />);

    const button = screen.getByRole('button', { name: /Btn/ });
    expect(button).toBeInTheDocument();
  });

  test('Call onClick', () => {
    const onClick = jest.fn();
    render(<MegaMenuItemLabel label="ClickMe" onClick={onClick} hasSubItems />);

    fireEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  test('Renders icon when hasSubItems = true', () => {
    render(<MegaMenuItemLabel label="Item" hasSubItems />);

    const icon = screen.getByTestId('icon');
    expect(icon).toBeInTheDocument();
  });

  test('Does not render icon hasSubItems = false', () => {
    render(<MegaMenuItemLabel label="Item" hasSubItems={false} />);

    expect(screen.queryByTestId('icon')).toBeNull();
  });
});
