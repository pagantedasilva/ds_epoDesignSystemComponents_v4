import React from 'react';
import { LandscapeCard, LandscapeCardImage, LandscapeCardBody, LandscapeCardButtons, LandscapeCardPreHeader, LandscapeCardHeader } from '..';
import { Button } from '@epo/epods-react-components/lib/Components/Button';
import { LandscapeCardProps } from '../types';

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
      defaultValue: 'https://placehold.co/600x300/png',
    },
    aspectRatio: {
      description: 'Aspect Ratio',
      table: {
        category: 'Content',
      },
      control: { type: 'text' },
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
  buttons = Buttons,
  ...args
}: LandscapeCardProps) => {
  return (
    <LandscapeCard {...args}>
      {/* Aplicar la clase responsive en la imagen */}
      <LandscapeCardImage imageUrl={imageUrl} aspectRatio={aspectRatio}/>
      <div className="landscape-card-text" style={{ padding: '24px' }}>
        <LandscapeCardPreHeader  style={{lineHeight:'24px'}}>{preHeader}</LandscapeCardPreHeader>
        <LandscapeCardHeader>{header}</LandscapeCardHeader>
        <LandscapeCardBody style={{lineHeight:'20px'}}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </LandscapeCardBody>
        <LandscapeCardButtons>{buttons}</LandscapeCardButtons>
      </div>
    </LandscapeCard>
  );
};
