import React from 'react';
import { render, fireEvent, screen } from "@testing-library/react";

import { Checkbox } from "../";
import { wrappedWithTheme } from "../../../Utilities/test/test-utils";

describe('Checkbox component', () => {
  test('is rendered', () => {
    const CheckboxWithTheme = wrappedWithTheme(
        <Checkbox
            data-testid="epo-checkbox"
            aria-label="Checkbox label"
            data-attr="custom attr"
            id="test-id"
            name="test-name"
            description={'Medium description'}
            checked
        >
            {'Checkbox label'}
        </Checkbox>
      );

    render(<CheckboxWithTheme />);
    expect(screen.getByTestId('epo-checkbox')).toHaveAttribute('aria-label', 'Checkbox label');
    expect(screen.getByText('Medium description')).toBeInTheDocument();
    expect(screen.getByTestId('epo-checkbox')).toHaveDescription('Medium description');
    expect(screen.getByTestId('epo-checkbox')).toBeChecked();
  });

  test('is rendered with icons', () => {
    const CheckboxWithTheme = wrappedWithTheme(
        <Checkbox
            data-testid="epo-checkbox"
            aria-label="Checkbox label"
            data-attr="custom attr"
            id="test-id"
            name="test-name"
            description={'Medium description'}
            checked
            checkmarkIcon="star"
        >
            {'Checkbox label'}
        </Checkbox>
    );

    render(<CheckboxWithTheme />);
    expect(screen.getByTestId('epo-checkbox')).toHaveAttribute('aria-label', 'Checkbox label');
    expect(screen.getByText('Medium description')).toBeInTheDocument();
    expect(screen.getByTestId('epo-checkbox')).toHaveDescription('Medium description');
    expect(screen.getByTestId('epo-checkbox')).toBeChecked();
  });

  test('is disabled', () => {
    const CheckboxWithTheme = wrappedWithTheme(
        <Checkbox
            data-testid="epo-checkbox"
            aria-label="Checkbox label"
            data-attr="custom attr"
            id="test-id"
            name="test-name"
            description={'Medium description'}
            checked
            disabled
            checkmarkIcon="star"
        >
            {'Checkbox label'}
        </Checkbox>
    );

    render(<CheckboxWithTheme />);
    expect(screen.getByTestId('epo-checkbox')).toHaveAttribute('aria-label', 'Checkbox form');
    expect(screen.getByText('Medium description')).toBeInTheDocument();
    expect(screen.getByTestId('epo-checkbox')).toHaveDescription('Medium description');
    expect(screen.getByTestId('epo-checkbox')).toBeChecked();
    expect(screen.getByTestId('epo-checkbox')).toBeDisabled();
  });

  test('is unchecked', () => {
    const CheckboxWithTheme = wrappedWithTheme(
        <Checkbox
            data-testid="epo-checkbox"
            aria-label="Checkbox label"
            data-attr="custom attr"
            id="test-id"
            name="test-name"
            description={'Medium description'}
            checked
            disabled
            checkmarkIcon="star"
        >
            {'Checkbox label'}
        </Checkbox>
    );

    render(<CheckboxWithTheme />);
    expect(screen.getByTestId('epo-checkbox')).toHaveAttribute('aria-label', 'Checkbox form');
    expect(screen.getByText('Medium description')).toBeInTheDocument();
    expect(screen.getByTestId('epo-checkbox')).toHaveDescription('Medium description');
    expect(screen.getByTestId('epo-checkbox')).toBeChecked();
    expect(screen.getByTestId('epo-checkbox')).toBeDisabled();
    fireEvent.click(screen.getByTestId('epo-checkbox'));
    expect(screen.getByTestId('epo-checkbox').checked).toEqual(false);
  });
})