import React from 'react';
import { render, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { Button } from '../';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('Button component', () => {
  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  xtest('has no a11y errors', async () => {
    const ButtonWithTheme = wrappedWithTheme(<Button data-testid="epo-button" />);
    const { container } = render(<ButtonWithTheme />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { getByTestId } = render(
      <Button theme="primary" data-testid="epo-button">
        click me
      </Button>
    );
    expect(getByTestId('epo-button')).toHaveAttribute('theme', 'primary');
  });

  test('is rendered with text', () => {
    const { getByRole } = render(
      <Button text="text button" data-testid="epo-button">
        click me
      </Button>
    );
    getByRole('button', { name: /click me text button/i });
  });

  test('is rendered with shape', () => {
    const { getByTestId } = render(
      <Button shape="pill" data-testid="epo-button">
        click me
      </Button>
    );
    expect(getByTestId('epo-button')).toHaveAttribute('shape', 'pill');
  });

  test('is rendered with secondary theme and icon before', () => {
    const { getByTestId } = render(
      <Button theme="secondary" iconBefore="warning" data-testid="epo-button">
        click me
      </Button>
    );

    expect(getByTestId('epo-button')).toHaveAttribute('theme', 'secondary');
    expect(getByTestId('epo-button')?.firstChild?.firstChild).toHaveClass('icon-warning');
  });

  test('is rendered with tertiary theme and icon after', () => {
    const { getByTestId } = render(
      <Button theme="tertiary" iconAfter="check" data-testid="epo-button">
        click me
      </Button>
    );

    expect(getByTestId('epo-button')).toHaveAttribute('theme', 'tertiary');
    expect(getByTestId('epo-button')?.lastChild?.firstChild).toHaveClass('icon-check');
  });

  test('is rendered in radio mode', () => {
    const { getByTestId } = render(
      <Button theme="tertiary" mode="radio" data-testid="epo-button">
        click me
      </Button>
    );

    const button = getByTestId('epo-button');
    expect(button).toHaveAttribute('mode', 'radio');
    expect(button).toHaveAttribute('aria-checked', 'false');
  });

  test('is rendered in checkbox mode and is selected', () => {
    const { getByTestId } = render(
      <Button theme="tertiary" mode="checkbox" data-testid="epo-button" isSelected>
        click me
      </Button>
    );

    const button = getByTestId('epo-button');
    expect(button).toHaveAttribute('mode', 'checkbox');
    expect(button).toHaveAttribute('aria-checked', 'true');
  });
});
