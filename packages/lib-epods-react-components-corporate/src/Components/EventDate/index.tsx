import React from 'react';
import { EventDateProps } from './types';
import { View } from './view';

export const EventDate = React.forwardRef<HTMLDivElement, EventDateProps>((props, ref) => {
  return <View {...props} ref={ref} />;
});

EventDate.displayName = 'EventDate';
