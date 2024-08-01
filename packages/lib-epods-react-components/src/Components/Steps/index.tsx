import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

export type StepsProps = Omit<ISmartProps, 'css'>;

export const Steps = React.forwardRef((props: StepsProps, ref: any) => {
  return <View {...props} ref={ref} />;
});
