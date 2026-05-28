import React from 'react';
import { CarouselHeroProps, CarouselHero } from '../index';
import { mockData } from '../../Card/storybook/mockData/HeroCard';
import { HeroCardPattern, HeroCardProps } from '../../Card/storybook/patterns/HeroCard';
import { argTypes } from './config/argTypes';

export default {
  title: 'Navigation/CarouselHero',
  component: CarouselHero,
  args: {
    type: 'inverted',
  },
  argTypes,
};

const renderHeroCard = (props: HeroCardProps) => {
  return <HeroCardPattern {...props} />;
};

export const PlaygroundLite = (args: CarouselHeroProps) => {
  const mockCards = mockData.map((card) => ({
    id: card.id,
    label: card.label,
    src: () => renderHeroCard(card),
  }));

  return (
    <div>
      <CarouselHero {...args} cards={mockCards} />
    </div>
  );
};
