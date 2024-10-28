import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

export type DropdownButtonProps = Omit<ISmartProps, 'css'>;

export const DropdownButton = React.forwardRef((props: DropdownButtonProps, ref: any) => {
  return <View {...props} ref={ref} />;
});
