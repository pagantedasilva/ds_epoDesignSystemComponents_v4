import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

export type RadioProps = Omit<ISmartProps, 'css'>;

export const Radio = React.forwardRef((props: RadioProps, ref: any) => {
  return <View {...props} ref={ref} />;
});
