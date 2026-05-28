import React, { useState } from 'react';
import { CarouselHeroNavigator, CarouselHeroNavigatorProps } from '..';
import { argTypes } from './config/argTypes';

export default {
  title: 'Navigation/CarouselHeroNavigator',
  component: CarouselHeroNavigator,
  argTypes,
  args: {
    navigatorTabs: [
      { id: 1, content: 'Slide 1' },
      { id: 2, content: 'Slide 2' },
      { id: 3, content: 'Slide 3' },
      { id: 4, content: 'Slide 4' },
      { id: 5, content: 'Slide 5' },
      { id: 6, content: 'Slide 6' },
      { id: 7, content: 'Slide 7' },
    ],
  },
};

export const PlaygroundLite = (args: CarouselHeroNavigatorProps) => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div>
      <CarouselHeroNavigator
        key={JSON.stringify(args)}
        navigatorTabs={args.navigatorTabs}
        togglePause={() => console.log('Pause toggled')}
        activeTab={activeTab}
        onTabClick={(index) => {
          setActiveTab(index);
          console.log(`Tab number ${index + 1} clicked`);
        }}
      />
    </div>
  );
};
