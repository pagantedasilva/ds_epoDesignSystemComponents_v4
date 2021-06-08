import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

export type TagProps = ISmartProps;

export const Tag = React.forwardRef((props: TagProps, ref: any) => {
	return <View {...props} rootref={ref} />;
});
