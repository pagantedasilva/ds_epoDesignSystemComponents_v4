import { View } from './view';
import { ISmartProps } from './types';
import React from 'react';

export const Splitter = React.forwardRef((props: ISmartProps, ref: any) => {
  return <View {...props} ref={ref} />;
});
