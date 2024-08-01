import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { keyboard } from '@testing-library/user-event/dist/keyboard';
import { BaseProvider } from 'baseui';
import { COUNTRIES } from 'baseui/phone-input';
import { axe } from 'jest-axe';
import React, { useEffect, useState } from 'react';
import { Client as Styletron } from 'styletron-engine-atomic';
import { Provider as StyletronProvider } from 'styletron-react';
import { PhoneInput as PhoneInputComponent, PhoneInputProps } from '..';
import { Theme } from '../../../Themes/themeProvider/ThemeProvider';

const PhoneInput = (props: PhoneInputProps) => {
  const { error, warning, positive } = props;
  const engine = new Styletron({ prefix: 'epo_' });
  const [_error, setError] = useState(false);
  const [_warning, setWarning] = useState(false);
  const [_positive, setPositive] = useState(false);
  useEffect(() => {
    setError(!!error);
    setWarning(!!warning);
    setPositive(!!positive);
  }, [error, positive, warning]);
  return (
    <StyletronProvider value={engine}>
      <BaseProvider theme={Theme}>
        <div data-testid="epods-phone-input">
          <PhoneInputComponent
            country={props.country}
            text={props.text}
            size={props.size}
            error={_error}
            positive={_positive}
            warning={_warning}
            disabled={props.disabled}
            placeholder={props.placeholder}
            withFlag={props.withFlag}
            onCountryChange={props.onCountryChange}
            onTextChange={props.onTextChange}
            {...props}
          />
        </div>
      </BaseProvider>
    </StyletronProvider>
  );
};

describe('Phone Input', () => {
  // Removed console.warn from testing logs
  beforeEach(() => {
    jest.spyOn(console, 'warn').mockImplementation(() => {});
  });

  afterEach(() => {
    cleanup();
  });

  test('is correctly rendered', () => {
    render(<PhoneInput />);
    expect(screen.getByTestId('epods-phone-input')).toBeInTheDocument();
  });

  test('is correctly rendered with different overrides', () => {
    render(<PhoneInput error size="large" withFlag />);
    expect(screen.getByTestId('epods-phone-input')).toBeInTheDocument();
  });

  test('is correctly rendered with external overrides', () => {
    render(
      <PhoneInput
        overrides={{
          Input: {
            props: {
              overrides: {
                Root: {
                  style: () => ({
                    backgroundColor: 'red',
                  }),
                },
              },
            },
          },
        }}
      />
    );
    expect(screen.getByTestId('epods-phone-input')).toBeInTheDocument();
  });

  /**
   * BaseUI select is not 100% a11y compliant
   * This test should be re-activated once
   * the library is updated to later versions
   */
  xtest('has no a11y errors', async () => {
    const { container } = render(<PhoneInput />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  describe('dropdown section', () => {
    test('initial country display', () => {
      render(<PhoneInput country={COUNTRIES.NL} />);
      expect(screen.getByText('+31')).toBeInTheDocument();
    });

    test("selecting another element updates the view and triggers 'onCountryChange'", () => {
      const onCountryChangeFn = jest.fn();
      render(<PhoneInput country={COUNTRIES.NL} onCountryChange={onCountryChangeFn} />);
      const PhoneDropdownElement = screen.getByTestId('epo-phone-dropdown-root').children[0];
      fireEvent.click(PhoneDropdownElement);
      // Dropdown contains all countries
      expect(screen.getAllByTestId('epo-country-select-dropdown-item').length).toEqual(Object.keys(COUNTRIES).length);
      fireEvent.click(screen.getByText(COUNTRIES.ES.label).parentElement as HTMLLIElement);
      // Dropdown should have closed
      expect(screen.queryByTestId('epo-country-select-dropdown-item')).not.toBeInTheDocument();
      // onCountryChange should have been called
      expect(onCountryChangeFn).toHaveBeenCalledTimes(1);
      const response = {
        option: COUNTRIES.ES,
        type: 'select',
        value: [COUNTRIES.ES],
      };
      expect(onCountryChangeFn).toHaveBeenCalledWith(response);
    });

    test('withFlag displays flags instead of initials', () => {
      render(<PhoneInput country={COUNTRIES.NL} withFlag={true} />);
      // Has flag displayed on the dropdown
      expect(screen.getAllByTestId('phone-input-flag').length).toEqual(1);
      const PhoneDropdownElement = screen.getByTestId('epo-phone-dropdown-root').children[0];
      fireEvent.click(PhoneDropdownElement);
      // Dropdown contains all flags + 1 from the display
      expect(screen.getAllByTestId('phone-input-flag').length).toEqual(Object.keys(COUNTRIES).length + 1);
    });
  });

  describe('input section', () => {
    test('placeholder text display', () => {
      render(<PhoneInput country={COUNTRIES.NL} placeholder="placeholder" />);
      const InputElement = screen.getByTestId('epo-phone-input-root').getElementsByTagName('input')[0];
      expect(InputElement.placeholder).toEqual('placeholder');
    });

    test('initial text display', () => {
      render(<PhoneInput country={COUNTRIES.NL} text="123456789" />);
      const InputElement = screen.getByTestId('epo-phone-input-root').getElementsByTagName('input')[0];
      expect(InputElement).toHaveValue('123456789');
    });

    test("updating the phone input updates the view and triggers 'onTextChange'", () => {
      const onTextChangeFn = jest.fn();
      render(<PhoneInput country={COUNTRIES.NL} onTextChange={onTextChangeFn} />);
      const InputElement = screen.getByTestId('epo-phone-input-root').getElementsByTagName('input')[0];
      InputElement.focus();
      keyboard('12345');
      // onTextChangeFn should have been called
      expect(onTextChangeFn).toHaveBeenCalledTimes(5);
    });

    test('clearable works properly and shows the desired icon', () => {
      const onTextChangeFn = jest.fn();
      render(<PhoneInput country={COUNTRIES.NL} clearable onTextChange={onTextChangeFn} text="123456" />);
      const InputElement = screen.getByTestId('epo-phone-input-root').getElementsByTagName('input')[0];
      InputElement.focus();
      const ClearIcon = screen.getByTestId('epods-clear-icon-phone-input');
      expect(ClearIcon).toBeInTheDocument();
      fireEvent.click(ClearIcon.parentElement as HTMLSpanElement);
      expect(onTextChangeFn).toHaveBeenCalledTimes(1);
    });

    test('disabled does not allow typing', () => {
      const onTextChangeFn = jest.fn();
      render(<PhoneInput country={COUNTRIES.NL} disabled onTextChange={onTextChangeFn} />);
      const InputElement = screen.getByTestId('epo-phone-input-root').getElementsByTagName('input')[0];
      InputElement.focus();
      keyboard('12345');
      expect(onTextChangeFn).not.toBeCalled();
    });

    test('readOnly does not allow typing', () => {
      const onTextChangeFn = jest.fn();
      render(<PhoneInput country={COUNTRIES.NL} readOnly disabled onTextChange={onTextChangeFn} />);
      const InputElement = screen.getByTestId('epo-phone-input-root').getElementsByTagName('input')[0];
      InputElement.focus();
      keyboard('12345');
      expect(onTextChangeFn).not.toBeCalled();
    });

    test('iconBefore and iconAfter displays icons properly', () => {
      render(<PhoneInput iconBefore="more_vert" iconAfter="search" />);
      const InputElement = screen.getByTestId('epo-phone-input-root');
      // First item should be icon search
      expect(InputElement.children[0].getElementsByClassName('icon-more_vert').length).toEqual(1);
      // Last item should be icon more_vert
      expect(
        InputElement.children[InputElement.children.length - 1].getElementsByClassName('icon-search').length
      ).toEqual(1);
    });

    test('startEnhancer and endEnhancer displays correctly', () => {
      render(<PhoneInput endEnhancer="more_vert" startEnhancer="search" />);
      const InputElement = screen.getByTestId('epo-phone-input-root');
      // First item should be string "search" not icon search
      expect(InputElement.children[0].getElementsByClassName('icon-search').length).toEqual(0);
      expect(screen.getByText('search')).toBeInTheDocument();
      // Last item should be string "more_vert" not icon more_vert
      expect(
        InputElement.children[InputElement.children.length - 1].getElementsByClassName('icon-more_vert').length
      ).toEqual(0);
      expect(screen.getByText('more_vert')).toBeInTheDocument();
    });
  });

  xdescribe('properly displays the overrides of the', () => {
    xtest('compact size', () => {
      render(<PhoneInput size="compact" />);
      const PhoneInputElement = screen.getByTestId('epo-phone-input-root');
      const PhoneDropdownElement = screen.getByTestId('epo-phone-dropdown-root');
      expect(getComputedStyle(PhoneInputElement).height).toEqual('var(--epods--input-compact-height)');
      expect(getComputedStyle(PhoneDropdownElement).height).toEqual('var(--epods--input-compact-height)');
    });

    test('warning state', () => {
      render(<PhoneInput warning />);
      const PhoneDropdownElement = screen.getByTestId('epo-phone-dropdown-root').children[0]; // Dropdown styling is applied to the child
      const PhoneInputElement = screen.getByTestId('epo-phone-input-root');
      const InputElementStyle = getComputedStyle(PhoneInputElement);
      const DropdownElementStyle = getComputedStyle(PhoneDropdownElement);
      expect(InputElementStyle.backgroundColor).toEqual('var(--epods--color-signal-warning-bg)');
      expect(DropdownElementStyle.backgroundColor).toEqual('var(--epods--color-signal-warning-bg)');
      expect(InputElementStyle.borderColor).toEqual('var(--epods--color-signal-warning-border)');
      expect(DropdownElementStyle.borderColor).toEqual('var(--epods--color-signal-warning-border)');
    });

    xtest('error state', () => {
      render(<PhoneInput error />);
      const PhoneDropdownElement = screen.getByTestId('epo-phone-dropdown-root').children[0]; // Dropdown styling is applied to the child
      const PhoneInputElement = screen.getByTestId('epo-phone-input-root');
      const InputElementStyle = getComputedStyle(PhoneInputElement);
      const DropdownElementStyle = getComputedStyle(PhoneDropdownElement);
      expect(InputElementStyle.backgroundColor).toBe('var(--epods--color-signal-error-bg)');
      expect(DropdownElementStyle.backgroundColor).toBe('var(--epods--color-signal-error-bg)');
      expect(InputElementStyle.borderColor).toBe('var(--epods--color-signal-error-border)');
      expect(DropdownElementStyle.borderColor).toBe('var(--epods--color-signal-error-border)');
    });

    xtest('positive state', () => {
      render(<PhoneInput positive />);
      const PhoneDropdownElement = screen.getByTestId('epo-phone-dropdown-root').children[0]; // Dropdown styling is applied to the child
      const PhoneInputElement = screen.getByTestId('epo-phone-input-root');
      const InputElementStyle = getComputedStyle(PhoneInputElement);
      const DropdownElementStyle = getComputedStyle(PhoneDropdownElement);
      expect(InputElementStyle.backgroundColor).toBe('var(--epods--color-signal-success-bg)');
      expect(DropdownElementStyle.backgroundColor).toBe('var(--epods--color-signal-success-bg)');
      expect(InputElementStyle.borderColor).toBe('var(--epods--color-signal-success-border)');
      expect(DropdownElementStyle.borderColor).toBe('var(--epods--color-signal-success-border)');
    });

    xtest('readOnly state', () => {
      render(<PhoneInput readOnly />);
      const PhoneDropdownElement = screen.getByTestId('epo-phone-dropdown-root').children[0]; // Dropdown styling is applied to the child
      const PhoneInputElement = screen.getByTestId('epo-phone-input-root');
      const InputElementStyle = getComputedStyle(PhoneInputElement);
      const DropdownElementStyle = getComputedStyle(PhoneDropdownElement);
      expect(InputElementStyle.backgroundColor).toBe('var(--epods--color-bg-input-readonly)');
      expect(DropdownElementStyle.backgroundColor).toBe('var(--epods--color-bg-input-readonly)');
      expect(InputElementStyle.borderColor).toBe('var(--epods--color-border)');
      expect(DropdownElementStyle.borderColor).toBe('var(--epods--color-border)');
    });
  });
});
