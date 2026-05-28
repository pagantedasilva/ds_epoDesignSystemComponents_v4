import React from 'react';
import { View } from './view';
import { CarouselHeroNavigatorProps } from './types';

export const CarouselHeroNavigator = React.forwardRef(
  (props: CarouselHeroNavigatorProps, ref: React.Ref<HTMLDivElement>) => {
    return <View {...props} ref={ref} />;
  }
);

export { type CarouselHeroNavigatorProps } from './types';

CarouselHeroNavigator.displayName = 'CarouselHeroNavigator';
