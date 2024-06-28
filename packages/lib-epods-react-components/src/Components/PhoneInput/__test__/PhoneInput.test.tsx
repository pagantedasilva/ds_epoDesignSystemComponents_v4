import React, { useEffect, useState } from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BaseProvider } from 'baseui';
import { COUNTRIES } from 'baseui/phone-input';
import { axe } from 'jest-axe';
import { Client as Styletron } from 'styletron-engine-atomic';
import { Provider as StyletronProvider } from 'styletron-react';
import { PhoneInput as PhoneInputComponent } from '..';
import { Theme } from '../../../Themes/themeProvider/ThemeProvider';

const PhoneInput = (props) => {
  const { error, warning, positive } = props;
  const engine = new Styletron({ prefix: 'epo_' });
  const [state, setState] = useState({
    error: !!error,
    warning: !!warning,
    positive: !!positive,
  });

  useEffect(() => {
    setState({ error: !!error, warning: !!warning, positive: !!positive });
  }, [error, positive, warning]);

  return (
    <StyletronProvider value={engine}>
      <BaseProvider theme={Theme}>
          <PhoneInputComponent
            {...props}
            error={state.error}
            warning={state.warning}
            positive={state.positive}
          />
      </BaseProvider>
    </StyletronProvider>
  );
};

describe('Phone Input', () => {
  beforeEach(() => {
    jest.spyOn(console, 'warn').mockImplementation(() => {});
  });

  afterEach(() => {
    cleanup();
  });

  test('is correctly rendered', () => {
    render(<PhoneInput />);
    expect(screen.getByTestId('epo-phone-dropdown-root')).toBeInTheDocument();
  });

  test('is correctly rendered with different overrides', () => {
    render(<PhoneInput error size="large" withFlag />);
    expect(screen.getByTestId('epo-phone-dropdown-root')).toBeInTheDocument();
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
      />,
    );
    expect(screen.getByTestId('epo-phone-dropdown-root')).toBeInTheDocument();
  });

  xtest('has no a11y errors', async () => {
    const { container } = render(
	<PhoneInput 
		tabIndex={0}
		name="name"
		id="id-input"
		aria-label="Real label"/>);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  describe('dropdown section', () => {
    test('initial country display', () => {
      render(<PhoneInput country={COUNTRIES.NL} />);
      expect(screen.getByText('+31')).toBeInTheDocument();
    });

    test('selecting another element updates the view and triggers onCountryChange', () => {
      const onCountryChangeFn = jest.fn();
      render(<PhoneInput country={COUNTRIES.NL} onCountryChange={onCountryChangeFn} />);
      const phoneDropdown = screen.getByTestId('epo-phone-dropdown-root').children[0];
      fireEvent.click(phoneDropdown);
      expect(screen.getAllByTestId('epo-country-select-dropdown-item').length).toEqual(Object.keys(COUNTRIES).length);
      fireEvent.click(screen.getByText(COUNTRIES.ES.label).parentElement as HTMLLIElement);
      expect(screen.queryByTestId('epo-country-select-dropdown-item')).not.toBeInTheDocument();
      expect(onCountryChangeFn).toHaveBeenCalledWith({
        option: COUNTRIES.ES,
        type: 'select',
        value: [COUNTRIES.ES],
      });
    });

    test('withFlag displays flags instead of initials', () => {
      render(<PhoneInput country={COUNTRIES.NL} withFlag />);
      expect(screen.getAllByTestId('phone-input-flag').length).toEqual(1);
      const phoneDropdown = screen.getByTestId('epo-phone-dropdown-root').children[0];
      fireEvent.click(phoneDropdown);
      expect(screen.getAllByTestId('phone-input-flag').length).toEqual(Object.keys(COUNTRIES).length + 1);
    });
  });

  describe('input section', () => {
    test('placeholder text display', () => {
      render(<PhoneInput country={COUNTRIES.NL} placeholder="placeholder" />);
      const inputElement = screen.getByPlaceholderText('placeholder');
      expect(inputElement).toBeInTheDocument();
    });

    test('initial text display', () => {
      render(<PhoneInput country={COUNTRIES.NL} text="123456789" />);
      const inputElement = screen.getByDisplayValue('123456789');
      expect(inputElement).toBeInTheDocument();
    });

  //TODO: Check onTextChangeFn is called once )
	xtest('updating the phone input updates the view and triggers onTextChange', () => {
		const onTextChangeFn = jest.fn();
		
		render(<PhoneInput placeholder="Placeholder" country={COUNTRIES.NL} onTextChange={onTextChangeFn} />);
		const inputElement = screen.getByPlaceholderText('Placeholder');
		expect(inputElement).toBeInTheDocument();
		userEvent.type(inputElement, '12345');
		expect(onTextChangeFn).toHaveBeenCalledTimes(5);
	});

    test('clearable works properly and shows the desired icon', () => {
      const onTextChangeFn = jest.fn();
      render(<PhoneInput country={COUNTRIES.NL} clearable onTextChange={onTextChangeFn} text="123456" />);
      const clearIcon = screen.getByTestId('epods-clear-icon-phone-input');
      fireEvent.click(clearIcon.parentElement as HTMLSpanElement);
      expect(onTextChangeFn).toHaveBeenCalledTimes(1);
    });

    test('disabled does not allow typing', () => {
      const onTextChangeFn = jest.fn();
      render(<PhoneInput country={COUNTRIES.NL} disabled onTextChange={onTextChangeFn} />);
      const inputElement = screen.getByRole('textbox');
      userEvent.type(inputElement, '12345');
      expect(onTextChangeFn).not.toBeCalled();
    });

    test('readOnly does not allow typing', () => {
      const onTextChangeFn = jest.fn();
      render(<PhoneInput country={COUNTRIES.NL} readOnly onTextChange={onTextChangeFn} />);
      const inputElement = screen.getByRole('textbox');
      userEvent.type(inputElement, '12345');
      expect(onTextChangeFn).not.toBeCalled();
    });

    test('iconBefore and iconAfter displays icons properly', () => {
      render(<PhoneInput iconBefore="more_vert" iconAfter="search" />);
      const inputElement = screen.getByTestId('epo-phone-input-root');
      expect(inputElement.querySelector('.icon-more_vert')).toBeInTheDocument();
      expect(inputElement.querySelector('.icon-search')).toBeInTheDocument();
    });

    test('startEnhancer and endEnhancer displays correctly', () => {
      render(<PhoneInput endEnhancer="more_vert" startEnhancer="search" />);
      expect(screen.getByText('search')).toBeInTheDocument();
      expect(screen.getByText('more_vert')).toBeInTheDocument();
    });
  });

  describe('properly displays the overrides of the', () => {
    test('compact size', () => {
      render(<PhoneInput size="compact" />);
      const phoneInputElement = screen.getByTestId('epo-phone-dropdown-root');
	    expect(phoneInputElement).toHaveStyle({
		    height: 'var(--epods--input-compact-height)'
	    });
    });

    test('warning state', () => {
      render(<PhoneInput warning />);
      const phoneInputElement = screen.getByTestId('epo-phone-dropdown-root');
	    expect(phoneInputElement).toHaveStyle({
		    backgroundColor: 'var(--epods--color-signal-warning-bg)',
		    borderColor: 'var(--epods--color-signal-warning-border)',
	    });
    });

    test('error state', () => {
      render(<PhoneInput error />);
      const phoneInputElement = screen.getByTestId('epo-phone-dropdown-root');
	    expect(phoneInputElement).toHaveStyle({
		    backgroundColor: 'var(--epods--color-signal-error-bg)',
		    borderColor: 'var(--epods--color-signal-error-border)',
	    });
    });

    test('positive state', () => {
      render(<PhoneInput positive />);
      const phoneInputElement = screen.getByTestId('epo-phone-dropdown-root');
	    expect(phoneInputElement).toHaveStyle({
		    backgroundColor: 'var(--epods--color-signal-success-bg)',
		    borderColor: 'var(--epods--color-signal-success-border)',
	    });
    });
  });
});
