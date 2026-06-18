import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

export type TimePickerProps = Omit<ISmartProps, 'css'>;

export const TimePicker = React.forwardRef<any, TimePickerProps>((props, ref) => {
  return <View {...props} ref={ref} />;
});
