import { Button } from '@epo/epods-react-components/lib/Components';
import { render } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import React from 'react';
import { wrappedWithTheme } from 'src/Utilities/test/test-utils';
import { LandscapeCard, LandscapeCardBody, LandscapeCardButtons, LandscapeCardHeader } from '../';

describe('LandscapeCard Component', () => {
  const LandscapeCardComponent = wrappedWithTheme(
    <LandscapeCard theme="default" data-testid="epo-Landscapecard">
      <LandscapeCardHeader>Card title</LandscapeCardHeader>
      <LandscapeCardBody>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
        magna aliqua.
      </LandscapeCardBody>
      <LandscapeCardButtons>Footer</LandscapeCardButtons>
    </LandscapeCard>
  );

  expect.extend(toHaveNoViolations);

  test('renders', () => {
    const { getByText, getByTestId } = render(<LandscapeCardComponent />);
    // expect(getByTestId('epo-Landscapecard')).toMatchSnapshot();
    expect(getByText('Card title')).toBeInTheDocument();
    // expect(getByText(/Lorem ipsum/)).toBeInTheDocument();
    // expect(getByText('Footer')).toBeInTheDocument();
  });

  test('has no a11y violations', async () => {
    const { container } = render(<LandscapeCardComponent />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
