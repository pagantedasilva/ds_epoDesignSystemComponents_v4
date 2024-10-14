import { Input } from '@epo/epods-react-components';
import { cleanup, render } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import React from 'react';
import { FormControl } from '..';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('FormControl component', () => {
  const FromControlWithTheme = wrappedWithTheme(
    <FormControl label="Form control label" caption="Optional caption" className="test" data-testid="epo-formcontrol">
      <Input aria-label="Input label" id="hello-input" />
    </FormControl>
  );

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<FromControlWithTheme />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('match snapshot', () => {
    const { getByTestId } = render(<FromControlWithTheme />);
    expect(getByTestId('epo-formcontrol')).toMatchSnapshot();
  });
});
