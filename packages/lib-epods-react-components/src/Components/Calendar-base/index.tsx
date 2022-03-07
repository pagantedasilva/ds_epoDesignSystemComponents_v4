import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

export type CalendarProps = ISmartProps;

export const Calendar = React.forwardRef((props: CalendarProps, ref: any) => {
	return <View {...props} ref={ref} />;
});
