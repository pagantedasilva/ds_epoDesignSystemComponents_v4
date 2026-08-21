import React from 'react';
import { render, screen, cleanup } from '@testing-library/react';

import { Checkbox } from '..';
import { axe, toHaveNoViolations } from 'jest-axe';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('Checkbox component', () => {
  const CheckboxWithThemeDefault = wrappedWithTheme(
    <Checkbox
      data-testid="epo-checkbox"
      aria-label="Checkbox label"
      data-attr="custom attr"
      id="test-id"
      name="test-name"
      description="Medium description"
      checked={false}
    >
      Checkbox label
    </Checkbox>
  );

  afterEach(cleanup);

  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<CheckboxWithThemeDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered with defined properties', () => {
    const { container } = render(<CheckboxWithThemeDefault />);
    expect(screen.getByText('Checkbox label', { selector: 'label > div > div' })).toBeInTheDocument();
    expect(screen.getByText('Medium description', { selector: 'div > div' })).toBeInTheDocument();
    expect(container.querySelector("input[aria-checked='false']")).toBeInTheDocument();
    expect(container.querySelector("label[data-testid='epo-checkbox']")).toBeInTheDocument();
  });

  test('is rendered with icons', () => {
    const CheckboxWithTheme = wrappedWithTheme(
      <Checkbox
        data-testid="epo-checkbox"
        aria-label="Checkbox label"
        data-attr="custom attr"
        id="test-id"
        name="test-name"
        description="Medium description"
        checked
        checkmarkIcon="star"
      >
        Checkbox label
      </Checkbox>
    );

    const { container } = render(<CheckboxWithTheme />);
    expect(screen.getByText('star', { selector: 'i' })).toBeInTheDocument();
    expect(screen.getByText('Checkbox label', { selector: 'label > div > div' })).toBeInTheDocument();
    expect(screen.getByText('Medium description', { selector: 'div > div' })).toBeInTheDocument();
    expect(container.querySelector("input[aria-checked='true']")).toBeInTheDocument();
    expect(container.querySelector("label[data-testid='epo-checkbox']")).toBeInTheDocument();
  });

  test('is disabled', () => {
    const CheckboxWithTheme = wrappedWithTheme(
      <Checkbox
        data-testid="epo-checkbox"
        aria-label="Checkbox label"
        data-attr="custom attr"
        id="test-id"
        name="test-name"
        description="Medium description"
        checked={false}
        disabled
        checkmarkIcon="star"
      >
        Checkbox label
      </Checkbox>
    );

    render(<CheckboxWithTheme />);
    expect(screen.getByTestId('epo-checkbox')).toContainHTML('disabled');
  });

  test('is checked', async () => {
    const CheckboxWithTheme = wrappedWithTheme(
      <Checkbox
        data-testid="epo-checkbox"
        aria-label="Checkbox label"
        data-attr="custom attr"
        id="test-id"
        name="test-name"
        description="Medium description"
        checked
        checkmarkIcon="star"
      >
        Checkbox label
      </Checkbox>
    );

    render(<CheckboxWithTheme />);
    expect(screen.getByTestId('epo-checkbox')).toContainHTML('aria-checked="true"');
  });

  test('is rendered with base checked icon', async () => {
    const CheckboxWithTheme = wrappedWithTheme(
      <Checkbox
        data-testid="epo-checkbox"
        aria-label="Checkbox label"
        data-attr="custom attr"
        id="test-id"
        name="test-name"
        description="Medium description"
        checked
      >
        Checkbox label
      </Checkbox>
    );

    const { container } = render(<CheckboxWithTheme />);
    expect(container.querySelector('.icon-check')).toBeInTheDocument();
  });

  test('is rendered with base remove icon', async () => {
    const CheckboxWithTheme = wrappedWithTheme(
      <Checkbox
        data-testid="epo-checkbox"
        aria-label="Checkbox label"
        data-attr="custom attr"
        id="test-id"
        name="test-name"
        description="Medium description"
        isIndeterminate
      >
        Checkbox label
      </Checkbox>
    );

    const { container } = render(<CheckboxWithTheme />);
    expect(container.querySelector('.icon-remove')).toBeInTheDocument();
  });

  test('is rendered in warning state without leaking the prop to the DOM', () => {
    const CheckboxWithTheme = wrappedWithTheme(
      <Checkbox
        data-testid="epo-checkbox"
        aria-label="Checkbox label"
        id="test-id"
        name="test-name"
        description="Medium description"
        warning
        checked
      >
        Checkbox label
      </Checkbox>
    );

    const { container } = render(<CheckboxWithTheme />);
    expect(screen.getByTestId('epo-checkbox')).toBeInTheDocument();
    expect(screen.getByText('Checkbox label', { selector: 'label > div > div' })).toBeInTheDocument();
    // `warning` is a custom prop and must not be forwarded to the underlying input element
    expect(container.querySelector('input[warning]')).not.toBeInTheDocument();
  });

  test('is rendered with override', async () => {
    const CheckboxWithTheme = wrappedWithTheme(
      <Checkbox
        overrides={{
          Checkmark: {
            style: {
              backgroundColor: 'red',
              width: '200px',
              height: '100px',
            },
          },
        }}
        checked
      >
        Checkbox label
      </Checkbox>
    );

    const { container } = render(<CheckboxWithTheme />);

    const baseComponent = container.querySelector('span');

    expect(baseComponent).toBeInTheDocument();
    expect(baseComponent).toHaveStyle('background-color: red');
    expect(baseComponent).toHaveStyle('width: 200px');
    expect(baseComponent).toHaveStyle('height: 100px');
  });
});
