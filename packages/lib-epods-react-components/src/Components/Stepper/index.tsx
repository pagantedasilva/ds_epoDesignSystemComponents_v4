import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

export type StepperProps = ISmartProps;
export const Stepper = React.forwardRef((props: StepperProps, ref: any) => {
	return <View {...props} rootref={ref} />;
});
