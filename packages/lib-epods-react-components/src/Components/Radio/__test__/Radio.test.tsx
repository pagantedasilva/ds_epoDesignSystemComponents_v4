import React from 'react';
import { render, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Radio } from '../';
import { MIcon } from '../../Icon';

describe('Radio component', () => {
  const RadioWithThemeDefault = wrappedWithTheme(
    <Radio value="1" description={'Some description for the radio button'} data-testid="epo-radio">
      {'Some label for the radio button'}
      <MIcon icon="info" color="lightblue" size="16px" style={{ verticalAlign: 'text-top' }}></MIcon>
    </Radio>
  );

  afterEach(cleanup);

  expect.extend(toHaveNoViolations);

  test.skip('has no a11y errors', async () => {
    const { container } = render(<RadioWithThemeDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('Radio component is rendered with correct attributes and content', () => {
    const { getByTestId, getByText } = render(<RadioWithThemeDefault />);
    const radioComponent = getByTestId('epo-radio');

    const radioInput = radioComponent.querySelector('input[type="radio"]') as HTMLInputElement;

    expect(radioInput).toBeInTheDocument();
    expect(radioInput.value).toBe('1');

    expect(getByText('Some description for the radio button')).toBeInTheDocument();
  });

  test('renders in warning state without leaking the prop to the DOM', () => {
    const RadioWithTheme = wrappedWithTheme(
      <Radio value="1" warning description="Some description for the radio button" data-testid="epo-radio">
        Some label for the radio button
      </Radio>
    );
    const { getByTestId, getByText } = render(<RadioWithTheme />);
    const radioComponent = getByTestId('epo-radio');

    expect(radioComponent.querySelector('input[type="radio"]')).toBeInTheDocument();
    expect(getByText('Some description for the radio button')).toBeInTheDocument();
    // `warning` is a custom prop and must not be forwarded to the underlying input element
    expect(radioComponent.querySelector('input[warning]')).not.toBeInTheDocument();
  });
});
