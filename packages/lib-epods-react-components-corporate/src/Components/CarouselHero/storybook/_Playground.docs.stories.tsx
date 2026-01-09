import React from 'react';
import { CarouselHero, CarouselHeroProps } from '../index';
import { Card } from '../../../Card';
import { InsertPhotoOutline } from '@epo/epods-svg-icons/lib/Icons/InsertPhotoOutline';

export default {
  title: 'Navigation/Carousel/CarouselHero',
  component: CarouselHero,
  argTypes: {
    autoplayInterval: { control: 'number', defaultValue: 3000 },
    circular: { control: 'boolean', defaultValue: true },
  },
};

const MockImage = () => (
  <div
    style={{
      height: '216px',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#E9EEF1',
    }}
    className="mx-l"
  >
    <InsertPhotoOutline className="mh-100 mw-100" color="#BABEC1" size="180px" />
  </div>
);

const StoryCard = (likes: number) => {
  return (
    <Card
      key={`storybook-primecarousel-${likes}`}
      style={{ '--epods--contentcard-root-width': 'none', border: 'none' }}
      className="m-s"
    >
      <MockImage />
    </Card>
  );
};

export const Playground = ({ ...args }: CarouselHeroProps) => {
  const mockItems = [
    { id: 1, src: () => StoryCard(1), label: 'We have only just begun' },
    { id: 2, src: () => StoryCard(5), label: 'Commited to excellence' },
    { id: 3, src: () => StoryCard(9), label: 'Have a novel idea? Check that is not taken' },
    { id: 4, src: () => StoryCard(11), label: 'Strategic Plan 2023' },
    { id: 5, src: () => StoryCard(13), label: 'Fifth topic name' },
    { id: 6, src: () => StoryCard(15), label: 'Sixth topic name' },
    { id: 6, src: () => StoryCard(15), label: 'Seventh topic name' },
  ];
  return (
    <div style={{ maxWidth: 'var(--epods--carouselNavigator-root-width)' }}>
      <CarouselHero
        key={JSON.stringify(args)}
        {...args}
        responsiveOptions={[
          {
            breakpoint: '10000px',
            numVisible: 3,
            numScroll: 3,
          },
          {
            breakpoint: '768px',
            numVisible: 1,
            numScroll: 1,
          },
        ]}
        items={mockItems}
        circular={true}
        showIndicators={false}
        showNavigators={false}
      />
    </div>
  );
};
