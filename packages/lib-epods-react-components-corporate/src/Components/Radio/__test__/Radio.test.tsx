import { cleanup, render } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import React from 'react';

import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import { Radio } from '../';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('Radio component', () => {
  const RadioWithThemeDefault = wrappedWithTheme(
    <Radio value="1" description={'Some description for the radio button'} data-testid="epo-radio">
      {'Some label for the radio button'}
      <MIcon icon="info" color="lightblue" size="16px" style={{ verticalAlign: 'text-top' }}></MIcon>
    </Radio>
  );

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  xtest('has no a11y errors', async () => {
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
});
