import React from 'react';
import { View } from './view';
import { CarouselHeroProps } from './types';

export const CarouselHero = React.forwardRef((props: CarouselHeroProps, ref: React.Ref<HTMLDivElement>) => {
  return <View {...props} ref={ref} />;
});

export { type CarouselHeroProps } from './types';

CarouselHero.displayName = 'CarouselHero';
