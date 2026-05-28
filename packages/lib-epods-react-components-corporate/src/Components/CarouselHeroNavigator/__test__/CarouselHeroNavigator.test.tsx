import React from 'react';
import { cleanup, render } from '@testing-library/react';
import { CarouselHeroNavigator } from '../index';

describe('CarouselHeroNavigator component', () => {
  afterEach(cleanup);

  const mockLabels = [
    { id: 1, content: 'We have only just begun' },
    { id: 2, content: 'Commited to excellence' },
    { id: 3, content: 'Have a novel idea? Check that is not taken' },
    { id: 4, content: 'Strategic Plan 2023' },
    { id: 5, content: 'Fifth topic name' },
    { id: 6, content: 'Sixth topic name' },
    { id: 7, content: 'Seventh topic name' },
  ];

  test('is rendered', () => {
    const { getByTestId } = render(
      <CarouselHeroNavigator navigatorTabs={mockLabels} className={'mx-n-s'} activeTab={0} />
    );
    expect(getByTestId('epo-carousel-hero-navigator')).toMatchSnapshot();
  });
});
