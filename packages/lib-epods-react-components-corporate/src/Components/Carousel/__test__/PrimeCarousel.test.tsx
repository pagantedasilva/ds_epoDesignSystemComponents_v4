import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import { Implode } from '@epo/epods-react-components/lib/Components/Implode';
import { ThumbUp } from '@epo/epods-svg-icons/lib/Icons/ThumbUp';
import { cleanup, render } from '@testing-library/react';
import React from 'react';
import { PrimeCarousel } from '..';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Card, CardImage } from '../../Card';
import { CardLabel } from '../../CardLabel';

describe('PrimeCarousel component', () => {
  const mockLikes = [3, 5, 7, 9, 11, 13, 15];

  const testCarousel = (likes: number) => {
    return (
      <Card key={`storybook-primecarousel-${likes}`} shadow={false} className="mx-xs">
        <CardImage url="https://picsum.photos/600/300">
          <div className="pt-m">
            <CardLabel>News</CardLabel>
          </div>
        </CardImage>
        <div className="mt-m mx-n-m1 px-xs d-flex flex-column gap-xs">
          <div>
            <Implode
              separator={<MIcon icon="dot_view" size="11px" />}
              className="flex-wrap"
              listClassName="flex-wrap text-semibold c5s text-ds"
            >
              <div>30.01.2023</div>
              <div className="d-flex align-items-center text-nowrap">
                <ThumbUp className="m-xxxs" size="16px" /> 2
              </div>
            </Implode>
            <div className=" text-semibold c5s text-ds">by President</div>
          </div>
          <h5 className="my-0">Long night of museums in Munich</h5>
          <p className="my-0 display-card">
            Presentation of the film ”Exploring Art at the European Patent Office” & night tours on art in the ...
          </p>
        </div>
      </Card>
    );
  };

  const PrimeCarouselWithThemeDefault = wrappedWithTheme(
    <PrimeCarousel key={JSON.stringify({ infiniteLoop: true })} infiniteLoop>
      {mockLikes.map((likes) => testCarousel(likes))}
    </PrimeCarousel>
  );

  afterEach(cleanup);

  test('is rendered', () => {
    const { getByTestId } = render(<PrimeCarouselWithThemeDefault />);
    expect(getByTestId('epo-primecarousel')).toMatchSnapshot();
  });
});
