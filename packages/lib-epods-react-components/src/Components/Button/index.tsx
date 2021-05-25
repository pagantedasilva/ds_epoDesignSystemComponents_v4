import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

export type ButtonProps = ISmartProps;

export const Button = React.forwardRef((props: ButtonProps, ref: any) => {
	return <View {...props} ref={ref} />;
});
