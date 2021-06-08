import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

export type ButtonGropuProps = ISmartProps;
export const ButtonGroup = React.forwardRef((props: ISmartProps, ref: any) => {
	return <View viewref={ref} {...props} />;
});
