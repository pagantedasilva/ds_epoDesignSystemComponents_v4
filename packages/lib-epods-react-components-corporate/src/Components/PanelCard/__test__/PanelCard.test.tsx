import { Button } from '@epo/epods-react-components/lib/Components';
import { render } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import React from 'react';
import { wrappedWithTheme } from 'src/Utilities/test/test-utils';
import { PanelCard, PanelCardBody, PanelCardFooter, PanelCardHeader } from '../';

describe('PanelCard Component', () => {
  const PanelCardComponent = wrappedWithTheme(
    <PanelCard theme="default" data-testid="epo-panelcard">
      <PanelCardHeader headerIcon="info">Card title</PanelCardHeader>
      <PanelCardBody>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
        magna aliqua.
      </PanelCardBody>
      <PanelCardFooter>Footer</PanelCardFooter>
    </PanelCard>
  );

  expect.extend(toHaveNoViolations);

  test('renders', () => {
    const { getByText, getByTestId } = render(<PanelCardComponent />);
    expect(getByTestId('epo-panelcard')).toMatchSnapshot();
    expect(getByText('Card title')).toBeInTheDocument();
    expect(getByText(/Lorem ipsum/)).toBeInTheDocument();
    expect(getByText('Footer')).toBeInTheDocument();
  });

  test('has no a11y violations', async () => {
    const { container } = render(<PanelCardComponent />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
