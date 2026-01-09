import React from 'react';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import { Implode } from '@epo/epods-react-components/lib/Components/Implode';
import { ThumbUp } from '@epo/epods-svg-icons/lib/Icons/ThumbUp';
import { cleanup, render } from '@testing-library/react';
import { CAROUSEL_TYPE } from '../types';
import { Carousel } from '../index';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Card, CardImage } from '../../Card';
import { CategoryLabel } from '../../CategoryLabel';

describe('Carousel component', () => {
  const mockLikes = [3, 5, 7, 9, 11, 13, 15];

  const testCarousel = (likes: number) => {
    return (
      <Card key={`storybook-primecarousel-${likes}`} shadow={false} className="mx-xs">
        <CardImage url="https://picsum.photos/600/300">
          <div className="pt-m">
            <CategoryLabel>News</CategoryLabel>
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

  afterEach(cleanup);

  test('is rendered', () => {
    const CarouselWithThemeDefault = wrappedWithTheme(
      <Carousel key={JSON.stringify({ circular: true })} circular>
        {mockLikes.map((likes) => testCarousel(likes))}
      </Carousel>
    );

    const { getByTestId } = render(<CarouselWithThemeDefault />);

    expect(getByTestId('epo-carousel')).toMatchSnapshot();
  });

  test('is rendered with inverted type', () => {
    const CarouselWithThemeInverted = wrappedWithTheme(
      <Carousel key={JSON.stringify({ circular: true })} circular type={CAROUSEL_TYPE.INVERTED}>
        {mockLikes.map((likes) => testCarousel(likes))}
      </Carousel>
    );

    const { getByTestId } = render(<CarouselWithThemeInverted />);

    expect(getByTestId('epo-carousel')).toMatchSnapshot();
  });

  test('is rendered w/o navigators', () => {
    const { getByTestId } = render(
      <Carousel showNavigators={false}>{mockLikes.map((likes) => testCarousel(likes))}</Carousel>
    );
    console.log(getByTestId('epo-carousel'));
    expect(getByTestId('epo-carousel')).toMatchSnapshot();
  });

  test('forwards ref correctly', () => {
    const ref = React.createRef<HTMLDivElement>();
    const CarouselWithRef = wrappedWithTheme(
      <Carousel ref={ref}>{mockLikes.map((likes) => testCarousel(likes))}</Carousel>
    );
    render(<CarouselWithRef />);
    expect(ref.current).toBeTruthy();
  });

  test('renders without circular prop', () => {
    const CarouselNonCircular = wrappedWithTheme(
      <Carousel circular={false}>{mockLikes.map((likes) => testCarousel(likes))}</Carousel>
    );
    const { getByTestId } = render(<CarouselNonCircular />);
    expect(getByTestId('epo-carousel')).toBeTruthy();
  });

  test('passes additional props to PrimeCarousel', () => {
    const CarouselWithAdditionalProps = wrappedWithTheme(
      <Carousel numVisible={3} numScroll={1}>
        {mockLikes.map((likes) => testCarousel(likes))}
      </Carousel>
    );
    const { getByTestId } = render(<CarouselWithAdditionalProps />);
    expect(getByTestId('epo-carousel')).toBeTruthy();
  });
});
