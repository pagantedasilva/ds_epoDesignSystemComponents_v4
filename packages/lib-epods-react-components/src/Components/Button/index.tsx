import React from 'react';
import { withTooltip } from './../../Utilities/hoc/withTooltip';
import { ISmartProps } from './types';
import { View } from './view';

export type ButtonProps = Omit<ISmartProps, 'css'>;

export const Button = React.forwardRef((props: ButtonProps, ref: any) => {
	return <View {...props} ref={ref} />;
});

//export const TButton = withTooltip(Button);
