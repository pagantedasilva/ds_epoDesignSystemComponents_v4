import { cleanup, render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import React from 'react';

import { Button } from '@epo/epods-react-components';
import { FlippingCard, FlippingCardBack, FlippingCardFront, FlippingCardOverlay, FlippingCardOverlayTitle } from '..';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('FlippigCard component', () => {
  const FlippingCardWithThemeDefault = wrappedWithTheme(
    <FlippingCard data-testid="epo-flippingcard">
      <FlippingCardFront>
        <FlippingCardOverlay>
          <FlippingCardOverlayTitle>A musical, dramatic, literary or artistic work?</FlippingCardOverlayTitle>
        </FlippingCardOverlay>
      </FlippingCardFront>
      <FlippingCardBack>
        <p className="m-0">
          It could be an innovative way you process customer queries, or manage your supply chain or handle financial
          transactions. Things like “loyalty cards” (to attract more customers) or “super-size” meals (to encourage
          customers to spend more) or endorsement by celebrities & influencers (to have more impact through marketing).
        </p>
        <Button className="mt-m2" iconBefore="arrow_forward" size="compact" aria-label="More information">
          More information
        </Button>
      </FlippingCardBack>
    </FlippingCard>
  );

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  xtest('has no a11y errors', async () => {
    const { container } = render(<FlippingCardWithThemeDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { getByTestId } = render(<FlippingCardWithThemeDefault />);
    expect(getByTestId('epo-flippingcard')).toMatchSnapshot();
    expect(screen.getByText('A musical, dramatic, literary or artistic work?')).toBeInTheDocument();
    expect(screen.getByText('More information')).toBeInTheDocument();
  });
});
