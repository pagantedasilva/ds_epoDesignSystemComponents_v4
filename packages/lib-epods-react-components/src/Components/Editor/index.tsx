import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

export const Editor = React.forwardRef((props: ISmartProps, ref: any) => {
	return <View ref={ref} {...props} />;
});
