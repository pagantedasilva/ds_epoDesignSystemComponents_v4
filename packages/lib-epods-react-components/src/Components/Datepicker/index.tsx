import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

export type DatepickerProps = Omit<ISmartProps, 'css'>;

export const Datepicker = React.forwardRef((props: DatepickerProps, ref: any) => {
  console.log('props en DatePicker NEUTRAL');
  console.log(props);
  return <View {...props} ref={ref} />;
});
