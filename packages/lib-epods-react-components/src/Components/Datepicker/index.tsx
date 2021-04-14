import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

export type DatepickerProps = ISmartProps;

export const Datepicker = (props: DatepickerProps) => {
	return <View {...props} />;
};
