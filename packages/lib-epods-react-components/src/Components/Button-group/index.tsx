import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

export type ButtonGroupProps = Omit<ISmartProps, 'css'>;
export const ButtonGroup = React.forwardRef((props: ISmartProps, ref: any) => {
  return <View {...props} />;
});
