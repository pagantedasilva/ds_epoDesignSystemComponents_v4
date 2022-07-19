import React from 'react';
import { View } from './view';
import { ISmartProps } from './types';

export type SkeletonProps = Omit<ISmartProps, 'css'>;

export const Skeleton = React.forwardRef((props: ISmartProps, ref: any) => {
	return <View {...props} ref={ref} />;
});
