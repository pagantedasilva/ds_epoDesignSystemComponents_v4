import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import React from 'react';
import { Combobox } from '..';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('Combobox component', () => {
  let options = [
    { label: 'AntiqueWhite', id: '#FAEBD7' },
    { label: 'Aqua', id: '#00FFFF' },
    { label: 'Aquamarine', id: '#7FFFD4' },
    { label: 'Azure', id: '#F0FFFF' },
    { label: 'Beige', id: '#F5F5DC' },
  ];

  const onChange = jest.fn();

  const renderCombobox = (value) => {
    const ComboboxComponent = wrappedWithTheme(
      <Combobox
        data-testid="epo-combobox"
        id="epo-combobox-97586"
        value={value}
        mapOptionToString={(option: any) => option.label}
        onChange={onChange}
        options={options}
      />
    );
    return render(<ComboboxComponent />);
  };

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  xtest('has no a11y errors', async () => {
    const { container } = renderCombobox('Azure');
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered with default value', () => {
    renderCombobox('Azure');
    const comboboxInput = screen.getByDisplayValue('Azure');
    expect(comboboxInput).toBeInTheDocument();
  });

  test('renders the list of items when clicked', async () => {
    renderCombobox('Azure');
    fireEvent.click(screen.getByDisplayValue('Azure'));
    expect(screen.getByText('AntiqueWhite')).toBeInTheDocument();
    expect(screen.getByText('Aqua')).toBeInTheDocument();
    expect(screen.getByText('Aquamarine')).toBeInTheDocument();
    expect(screen.getByText('Beige')).toBeInTheDocument();
  });

  test('lets the user select a value', async () => {
    renderCombobox('Azure');
    fireEvent.click(screen.getByDisplayValue('Azure'));
    fireEvent.click(screen.getByText('Aquamarine'));
    expect(onChange).toHaveBeenCalledWith('Aquamarine', { label: 'Aquamarine', id: '#7FFFD4' });
  });

  test('closes the dropdown when an item is selected', async () => {
    renderCombobox('Azure');
    fireEvent.click(screen.getByDisplayValue('Azure'));
    fireEvent.click(screen.getByText('Aquamarine'));
    expect(screen.queryByText('AntiqueWhite')).toBeNull;
  });

  test('allows keyboard navigation', async () => {
    renderCombobox('Azure');
    const comboboxInput = screen.getByDisplayValue('Azure');
    
    fireEvent.click(comboboxInput);

    fireEvent.keyDown(comboboxInput, { key: 'ArrowDown' });
    fireEvent.keyDown(screen.getByText('AntiqueWhite'), { key: 'Enter' });

    expect(onChange).toHaveBeenCalledTimes(2);
  });

  test('allows writing characters without filtering ', async () => {
    renderCombobox('Azure');
    const comboboxInput = screen.getByDisplayValue('Azure');

    fireEvent.click(comboboxInput);
    fireEvent.change(comboboxInput, { target: { value: 'B' } });

    expect(screen.getByText('Aqua')).toBeInTheDocument();
    expect(screen.getByText('Aquamarine')).toBeInTheDocument();
  });

  test('does not crash when there are no options', () => {
    const emptyOptions = [];
    const { container } = render(
        <Combobox
          data-testid="epo-combobox-empty"
          id="epo-combobox-empty"
          value={''}
          mapOptionToString={(option: any) => option.label}
          onChange={onChange}
          options={emptyOptions}
        />
    );
    expect(container).toBeInTheDocument();
  });

  test('maintains focus on the input after closing the dropdown', async () => {
    renderCombobox('Azure');
    const comboboxInput = screen.getByDisplayValue('Azure');

    fireEvent.click(comboboxInput);
    fireEvent.click(screen.getByText('Aquamarine')); 

    expect(comboboxInput).toHaveFocus();
  });

  test('auto-selects text content on focus when autoSelectOnFocus is true', () => {
    render(
      <Combobox
        data-testid="epo-combobox"
        id="epo-combobox-97586"
        value="Azure"
        mapOptionToString={(option: any) => option.label}
        onChange={onChange}
        options={options}
        autoSelectOnFocus
      />
    );
  
    const comboboxInput = screen.getByDisplayValue('Azure') as HTMLInputElement;
    fireEvent.focus(comboboxInput);
  
    expect(comboboxInput.selectionStart).toBe(0);
    expect(comboboxInput.selectionEnd).toBe('Azure'.length);
  });
});
