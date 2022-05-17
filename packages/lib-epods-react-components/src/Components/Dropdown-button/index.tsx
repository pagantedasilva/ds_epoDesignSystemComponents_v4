import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

export type DropdownButtonProps = ISmartProps;

export const DropdownButton = React.forwardRef((props: ISmartProps, ref: any) => {
	return <View {...props} ref={ref} />;
});
