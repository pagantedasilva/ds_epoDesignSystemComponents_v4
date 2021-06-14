import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

export type DatepickerProps = ISmartProps;

export const Datepicker = React.forwardRef((props: DatepickerProps, ref: any) => {
	return <View {...props} ref={ref} />;
});
