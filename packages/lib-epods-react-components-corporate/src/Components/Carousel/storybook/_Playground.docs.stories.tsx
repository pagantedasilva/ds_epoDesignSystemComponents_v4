import React from 'react';

import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import { Implode } from '@epo/epods-react-components/lib/Components/Implode';
import { ThumbUp } from '@epo/epods-svg-icons/lib/Icons/ThumbUp';
import { Carousel } from '../index';
import { argTypes } from './config/argTypes';
import { Card, CardImage } from '../../Card';
import { CategoryLabel } from '../../CategoryLabel';
import { CarouselStandardProps, CAROUSEL_TYPE } from '../types';

export default {
  title: 'Navigation/Carousel',
  component: Carousel,
  argTypes,
  args: {
    responsiveOptions: [
      { breakpoint: '1200px', numVisible: 3, numScroll: 1 },
      { breakpoint: '962px', numVisible: 2, numScroll: 1 },
      { breakpoint: '768px', numVisible: 1, numScroll: 1 },
    ],
  },
};

const StoryCard = (likes: number) => {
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
          Corporate carousel card is on the UI-UX review and this card is only an example, not a ready pattern.
        </p>
      </div>
    </Card>
  );
};

export const Playground = ({ ...args }: CarouselStandardProps) => {
  const mockValue = [1, 3, 5, 7, 9, 11, 13, 15];
  return (
    <div
      style={{
        maxWidth: '1200px',
        backgroundColor:
          args.type === CAROUSEL_TYPE.INVERTED ? 'var(--epods--color-corporate-cool-grey-15)' : 'transparent',
      }}
      className="border border-dashed rounded"
    >
      <Carousel
        key={JSON.stringify(args)}
        {...args}
        responsiveOptions={args.responsiveOptions}
        value={mockValue}
        itemTemplate={StoryCard}
      />
    </div>
  );
};
