import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

export type SpinnerProps = ISmartProps;

export const Spinner = React.forwardRef((props: SpinnerProps, ref: any) => {
	return <View ref={ref} {...props} />;
});
