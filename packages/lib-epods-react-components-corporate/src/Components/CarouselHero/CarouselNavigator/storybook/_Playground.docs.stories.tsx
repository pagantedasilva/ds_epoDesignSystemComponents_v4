import React, { useState } from 'react';
import { CarouselNavigator } from '..';
import { CarouselNavigatorStandardProps } from '../types';

export default {
  title: 'Navigation/Carousel/CarouselHero/CarouselNavigator',
  component: CarouselNavigator,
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
    overrides: { table: { disable: false } },
  },
};

export const Playground = ({ ...args }: CarouselNavigatorStandardProps) => {
  const mockLabels = [
    { id: 1, content: 'We have only just begun' },
    { id: 2, content: 'Commited to excellence' },
    { id: 3, content: 'Have a novel idea? Check that is not taken' },
    { id: 4, content: 'Strategic Plan 2023' },
    { id: 5, content: 'Fifth topic name' },
    { id: 6, content: 'Sixth topic name' },
    { id: 7, content: 'Seventh topic name' },
  ];

  const [activePage, setActivePage] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  return (
    <div style={{ maxWidth: 'var(--epods--carouselNavigator-root-width)' }}>
      <CarouselNavigator
        key={JSON.stringify(args)}
        {...args}
        labelTabs={mockLabels}
        activePage={activePage}
        pauseActive={isPaused}
        togglePause={() => setIsPaused((prev) => !prev)}
        onTabClick={(index) => setActivePage(index)}
        className={'mx-n-s'}
      />
    </div>
  );
};
