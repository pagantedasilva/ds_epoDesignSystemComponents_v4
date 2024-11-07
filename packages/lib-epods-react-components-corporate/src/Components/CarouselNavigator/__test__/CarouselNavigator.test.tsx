import { cleanup, render } from '@testing-library/react';
import React from 'react';
import { CarouselNavigator } from '..';

describe('CarouselNavigator component', () => {
  afterEach(cleanup);

  test('is rendered', () => {
    const { getByTestId } = render(<CarouselNavigator />);
    expect(getByTestId('epo-carousel-navigator')).toMatchSnapshot();
  });
});
