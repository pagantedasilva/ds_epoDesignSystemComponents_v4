import React from 'react';

import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';
import { Implode } from '@epo/epods-react-components/lib/Components/Implode';
import { ThumbUp } from '@epo/epods-svg-icons/lib/Icons/ThumbUp';
import { PrimeCarousel } from '..';

import { Card, CardImage } from '../../Card';
import { CardLabel } from '../../CardLabel';
import { PrimeCarouselStandardProps } from '../types';

export default {
  title: 'Navigation/Carousel',
  component: PrimeCarousel,
  argTypes: {
    infiniteLoop: {
      description: 'Set if the carousel loops',
      table: {
        type: {
          summary: 'Boolean',
        },
        defaultValue: {
          summary: true,
        },
      },
      defaultValue: true,
      control: { type: 'boolean' },
    },
    disablePaddingX: {
      description: 'Disables horizontal padding.',
      table: {
        type: {
          summary: 'Boolean',
        },
        defaultValue: {
          summary: false,
        },
      },
      defaultValue: false,
      control: { type: 'boolean' },
    },
    overrides: { table: { disable: false } },
  },
};

const StoryCard = (likes: number) => {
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

export const _Carousel = ({ ...args }: PrimeCarouselStandardProps) => {
  const mockLikes = [3, 5, 7, 9, 11, 13, 15];
  return (
    <div style={{ maxWidth: '900px' }} className="border border-dashed rounded">
      <PrimeCarousel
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
        value={mockLikes}
        itemTemplate={StoryCard}
        circular={true}
        className={args.disablePaddingX ? 'mx-n-s' : ' '}
      />
    </div>
  );
};
