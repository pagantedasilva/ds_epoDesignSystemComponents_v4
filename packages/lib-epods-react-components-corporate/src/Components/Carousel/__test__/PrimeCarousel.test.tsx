import { cleanup, render } from '@testing-library/react';
import React from 'react';
import { ThumbUp } from '@epo/epods-react-components/lib/Icons/ThumbUp';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import { Implode } from '@epo/epods-react-components/lib/Components/Implode';
import { CardInformationSubcomponent } from 'src/Components/CardSubcomponents/Information';
import { CardTitleSubcomponent } from 'src/Components/CardSubcomponents/Title';
import { ContentCard } from 'src/Components/ContentCard';
import { PrimeCarousel } from '..';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('PrimeCarousel component', () => {
  const mockLikes = [3, 5, 7, 9, 11, 13, 15];

  const testCarousel = (likes: number) => {
    return (
      <ContentCard
        key={`storybook-primecarousel-${likes}`}
        style={{ '--epods--contentcard-root-width': 'none', border: 'none' }}
      >
        <div className="pt-s">
          <CardInformationSubcomponent className="mb-xxs">
            <Implode separator={<MIcon icon="dot_view" size="11px" />} className="flex-wrap" listClassName="flex-wrap">
              <div>23.01.2023</div>
              <div>10:30 min</div>
              <div className="d-flex align-items-center text-nowrap">
                <ThumbUp className="m-xxxs" size="16px" /> {likes}
              </div>
            </Implode>
          </CardInformationSubcomponent>
          <CardTitleSubcomponent>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et
            dolore magna aliqua.
          </CardTitleSubcomponent>
        </div>
      </ContentCard>
    );
  };

  const PrimeCarouselWithThemeDefault = wrappedWithTheme(
    <PrimeCarousel data-testid="epo-primecarousel" key={JSON.stringify({ infiniteLoop: true })} infiniteLoop>
      {mockLikes.map((likes) => testCarousel(likes))}
    </PrimeCarousel>
  );

  afterEach(cleanup);

  test('is rendered', () => {
    const { getByTestId } = render(<PrimeCarouselWithThemeDefault />);
    expect(getByTestId('epo-primecarousel')).toMatchSnapshot();
  });
});
