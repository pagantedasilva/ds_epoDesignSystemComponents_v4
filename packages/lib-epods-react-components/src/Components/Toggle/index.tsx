import React from 'react';
import { View } from './view';
import { ISmartProps } from './types';

export type ToggleProps = Omit<ISmartProps, 'css'>;

export const Toggle = React.forwardRef((props: ToggleProps, ref: any) => {
  return <View aria-label="toggle" {...props} ref={ref} />;
});
