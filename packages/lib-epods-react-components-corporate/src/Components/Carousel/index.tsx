import React from 'react';
import { CarouselStandardProps } from './types';
import { View } from './view';

export const Carousel = React.forwardRef((props: CarouselStandardProps, ref: React.Ref<HTMLDivElement>) => {
  return <View {...props} ref={ref} />;
});
