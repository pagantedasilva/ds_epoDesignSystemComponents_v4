import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

export type ComboboxProps = Omit<ISmartProps, 'css'>;

export const Combobox = React.forwardRef((props: ComboboxProps, ref: any) => {
  return <View {...props} ref={ref} />;
});
