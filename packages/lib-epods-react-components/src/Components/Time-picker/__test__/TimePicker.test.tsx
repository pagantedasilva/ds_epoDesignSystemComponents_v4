import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { toHaveNoViolations } from 'jest-axe';
import React from 'react';
import { TimePicker } from '../';
import { overrides as timePickerOverrides } from '../overrides';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

const selectedValue = new Date('2026-01-01T16:20:00');

const renderWithTheme = (element: React.ReactElement) => {
  const WrappedComponent = wrappedWithTheme(element);
  return render(<WrappedComponent />);
};

describe('TimePicker component', () => {
  afterEach(cleanup);

  expect.extend(toHaveNoViolations);

  test('renders with default props', () => {
    const { container } = renderWithTheme(<TimePicker id="tp-test" />);
    expect(container.querySelector('[data-baseweb="select"]')).toBeInTheDocument();
  });

  test('renders with 24-hour format', () => {
    const { container } = renderWithTheme(<TimePicker id="tp-test" data-testid="epo-time" value={selectedValue} />);
    expect(container.querySelector('[aria-label*="24-hour format"]')).toBeInTheDocument();
  });

  test('renders with size mini', () => {
    const { container } = renderWithTheme(<TimePicker id="tp-mini" size="mini" value={selectedValue} />);
    expect(container.querySelector('[data-baseweb="select"]')).toHaveStyle('line-height: 20px');
  });

  test('renders with size compact', () => {
    const { container } = renderWithTheme(<TimePicker id="tp-compact" size="compact" value={selectedValue} />);
    expect(container.querySelector('[data-baseweb="select"]')).toHaveStyle('line-height: 22px');
  });

  test('renders with size large', () => {
    const { container } = renderWithTheme(<TimePicker id="tp-large" size="large" value={selectedValue} />);
    expect(container.querySelector('[data-baseweb="select"]')).toHaveStyle('line-height: 28px');
  });

  test('renders disabled state with correct border color', () => {
    const { container } = renderWithTheme(<TimePicker id="tp-disabled" disabled value={selectedValue} />);
    const timepicker = container.querySelector('[part^="epo-dropdown-"]') as HTMLElement;
    ['border-left-color', 'border-right-color', 'border-top-color', 'border-bottom-color'].forEach((prop) => {
      expect(timepicker).toHaveStyle(`${prop}: var(--epods--color-border-light)`);
    });
  });

  test('renders positive state styles', () => {
    const { container } = renderWithTheme(<TimePicker id="tp-positive" positive value={selectedValue} />);
    const timepicker = container.querySelector('[part^="epo-dropdown-"]') as HTMLElement;

    expect(timepicker).toHaveStyle('background-color: var(--epods--color-signal-success-bg)');
    ['border-left-color', 'border-right-color', 'border-top-color', 'border-bottom-color'].forEach((prop) => {
      expect(timepicker).toHaveStyle(`${prop}: var(--epods--color-signal-success-border)`);
    });
  });

  test('renders closed with arrow down icon', () => {
    const { container } = renderWithTheme(<TimePicker id="tp-closed" value={selectedValue} />);
    expect(container.querySelector('[aria-expanded="false"]')).toBeInTheDocument();
    expect(screen.getByTestId('keyboard_arrow_down-icon')).toBeInTheDocument();
  });

  test('renders open state with options and arrow up icon', () => {
    const { container } = renderWithTheme(<TimePicker id="tp-open" nullable />);

    fireEvent.click(screen.getByTestId('keyboard_arrow_down-icon'));

    expect(container.querySelector('[aria-expanded="true"]')).toBeInTheDocument();
    expect(screen.getByTestId('keyboard_arrow_up-icon')).toBeInTheDocument();
    expect(screen.getByText('00:00')).toBeInTheDocument();
  });

  test('uses 15-minutes increments by default', () => {
    renderWithTheme(<TimePicker id="tp-default-step" nullable />);
    fireEvent.click(screen.getByTestId('keyboard_arrow_down-icon'));

    expect(screen.getByText('00:00')).toBeInTheDocument();
    expect(screen.getByText('00:15')).toBeInTheDocument();
  });

  test('renders custom step options', () => {
    renderWithTheme(<TimePicker id="tp-custom-step" nullable step={3600} />);
    fireEvent.click(screen.getByTestId('keyboard_arrow_down-icon'));

    expect(screen.getByText('00:00')).toBeInTheDocument();
    expect(screen.getByText('01:00')).toBeInTheDocument();
  });

  test('applies maxDropdownHeight to the dropdown list', () => {
    renderWithTheme(<TimePicker id="tp-max-height" nullable maxDropdownHeight="112px" />);
    fireEvent.click(screen.getByTestId('keyboard_arrow_down-icon'));

    const menu = document.querySelector('[data-baseweb="menu"]') as HTMLElement;
    expect(menu).toHaveStyle('max-height: 112px');
  });

  test('does not open when disabled and clicked', () => {
    const { container } = renderWithTheme(<TimePicker id="tp-disabled-click" disabled nullable />);

    fireEvent.click(container.querySelector('[data-baseweb="select"]') as HTMLElement);

    expect(container.querySelector('[aria-expanded="true"]')).not.toBeInTheDocument();
    expect(screen.queryByText('00:00')).not.toBeInTheDocument();
  });

  test('clears value with backspace when nullable and clearable', () => {
    const onChange = jest.fn();
    renderWithTheme(
      <TimePicker id="tp-backspace-clear" value={selectedValue} nullable clearable onChange={onChange} />
    );
    const combobox = screen.getByRole('combobox', { name: /24-hour format/i });

    fireEvent.click(combobox);
    fireEvent.keyDown(combobox, { key: 'Backspace', code: 'Backspace', keyCode: 8 });

    expect(onChange).toHaveBeenCalledWith(null);
  });

  test('keeps focus and clears one character at a time with backspace', async () => {
    renderWithTheme(<TimePicker id="tp-backspace-focus" value={selectedValue} nullable clearable />);
    const combobox = screen.getByRole('combobox', { name: /24-hour format/i });

    fireEvent.click(combobox);
    fireEvent.keyDown(combobox, { key: 'Backspace', code: 'Backspace', keyCode: 8 });

    await waitFor(() => {
      const updatedCombobox = screen.getByRole('combobox', { name: /24-hour format/i });
      expect(updatedCombobox).toHaveFocus();
      expect(updatedCombobox).toHaveValue('16:2');
    });

    const updatedCombobox = screen.getByRole('combobox', { name: /24-hour format/i });
    fireEvent.keyDown(updatedCombobox, { key: 'Backspace', code: 'Backspace', keyCode: 8 });

    await waitFor(() => {
      const updatedAgainCombobox = screen.getByRole('combobox', { name: /24-hour format/i });
      expect(updatedAgainCombobox).toHaveFocus();
      expect(updatedAgainCombobox).toHaveValue('16:2');
    });
  });

  test('does not clear value with backspace when nullable is false', () => {
    const onChange = jest.fn();
    renderWithTheme(<TimePicker id="tp-backspace-not-nullable" value={selectedValue} clearable onChange={onChange} />);
    const combobox = screen.getByRole('combobox', { name: /24-hour format/i });

    fireEvent.click(combobox);
    fireEvent.keyDown(combobox, { key: 'Backspace', code: 'Backspace', keyCode: 8 });

    expect(onChange).not.toHaveBeenCalledWith(null);
  });

  test('does not clear value with backspace when clearable is false', () => {
    const onChange = jest.fn();
    renderWithTheme(
      <TimePicker
        id="tp-backspace-not-clearable"
        value={selectedValue}
        nullable
        clearable={false}
        onChange={onChange}
      />
    );
    const combobox = screen.getByRole('combobox', { name: /24-hour format/i });

    fireEvent.click(combobox);
    fireEvent.keyDown(combobox, { key: 'Backspace', code: 'Backspace', keyCode: 8 });

    expect(onChange).not.toHaveBeenCalledWith(null);
  });

  test('renders timezone label in selected value', () => {
    renderWithTheme(<TimePicker id="tp-tz" timeZoneLabel="CET" value={selectedValue} />);
    expect(screen.getByText('16:20 (CET)')).toBeInTheDocument();
  });

  test('does not append timezone label to non-string selected values', () => {
    const customLabel = <span>Custom label</span>;
    const getValueLabel = timePickerOverrides({
      timeZoneLabel: 'CET',
      css: () => '',
      props: {
        ref: React.createRef<HTMLDivElement>(),
      },
    } as any).Select.props.getValueLabel;

    expect(getValueLabel?.({ option: { label: customLabel } })).toBe(customLabel);
  });

  test('forwards ref to child component', () => {
    const ref = React.createRef();
    renderWithTheme(<TimePicker ref={ref} />);
    expect(ref.current).not.toBeNull();
  });
});
