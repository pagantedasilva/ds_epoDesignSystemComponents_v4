/* eslint-disable @typescript-eslint/no-use-before-define */
import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

export type TimePickerProps = Omit<ISmartProps, 'css'>;

export const TimePicker = React.forwardRef((props: TimePickerProps, ref: any) => {
  return <View {...props} ref={ref} />;
});
