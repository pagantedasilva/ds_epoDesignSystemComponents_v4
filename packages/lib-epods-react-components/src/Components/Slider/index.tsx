import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

export type SliderProps = Omit<ISmartProps, 'css'>;
export const Slider = React.forwardRef((props: SliderProps, ref: any) => {
  return <View {...props} ref={ref} />;
});
