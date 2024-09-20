import React from 'react';
import { LandscapeCard, LandscapeCardImage, LandscapeCardContent } from '..';
import { Button } from '@epo/epods-react-components/lib/Components/Button';
import { LandscapeCardImageProps, LandscapeCardProps } from '../types';

export default {
  title: 'Cards/Landscape Card',
  component: LandscapeCard,
  argTypes: {
    overrides: { table: { disable: false } },
    imageUrl: {
      description: 'Image Url',
      table: {
        category: 'Content',
      },
      control: { type: 'text' },
      defaultValue: 'https://picsum.photos/600/300', //'https://placehold.co/600x300/png',
    },
    aspectRatio: {
      description: 'Aspect Ratio of the image',
      table: {
        category: 'Content',
      },
      control: { type: 'text' },
      defaultValue: '1',
    },
    maxHeight: {
      description: 'Maximun height of the image',
      table: {
        category: 'Content',
      },
      control: { type: 'text' },
      defaultValue: '300px',
    },
  },
  buttons: { table: { disable: true }, hide: true },
};

const Buttons = (
  <>
    <Button theme="primary" iconBefore="arrow_forward">
      Card Link
    </Button>
    <Button theme="primary" iconBefore="arrow_forward">
      Card Link
    </Button>
  </>
);

export const _Playground = ({
  header = 'Card title',
  preHeader = 'Preline',
  imageUrl,
  aspectRatio,
  maxHeight,
  buttons = Buttons,
  ...args
}: LandscapeCardProps & LandscapeCardImageProps) => {
  return (
        <LandscapeCard {...args}>
            <LandscapeCardImage imageUrl={imageUrl} aspectRatio={aspectRatio} maxHeight={maxHeight} />
            <LandscapeCardContent>
                <p className="m-0">Preline</p>
                <h3 className="mt-0 mb-s">Card title</h3>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                <div className="d-flex flex-wrap gap-m mt-l">{buttons}</div>
            </LandscapeCardContent>
        </LandscapeCard>
  );
};
