import React from 'react';
import { View } from './view';
import { ISmartProps } from './types';

export type SkeletonProps = ISmartProps;

export const Skeleton = React.forwardRef((props: ISmartProps, ref: any) => {
	return <View {...props} ref={ref} />;
});
