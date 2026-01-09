import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import MegaMenuBackButton from '../Components/MegaMenuBackButton';

jest.mock('@epo/epods-react-components/lib/Components/Icon', () => ({
  MIcon: ({ icon }: any) => <div data-testid="icon">{icon}</div>,
}));

describe('MegaMenuBackButton', () => {
  test('renders the button', () => {
    render(<MegaMenuBackButton id="1" label="Back" />);
    const btn = screen.getByRole('button');
    expect(btn).toBeInTheDocument();
  });

  test('renders the label text', () => {
    render(<MegaMenuBackButton id="1" label="Go Back" />);
    expect(screen.getByText('Go Back')).toBeInTheDocument();
  });

  test('calls onClick when clicked', () => {
    const onClick = jest.fn();
    render(<MegaMenuBackButton id="1" label="Back" onClick={onClick} />);

    fireEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  test('renders the navigate_before icon', () => {
    render(<MegaMenuBackButton id="1" label="Back" />);

    const icon = screen.getByTestId('icon');
    expect(icon).toBeInTheDocument();
    expect(icon.textContent).toBe('navigate_before');
  });
});
