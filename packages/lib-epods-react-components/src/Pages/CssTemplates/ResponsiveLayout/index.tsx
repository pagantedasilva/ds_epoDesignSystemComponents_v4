import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

export type ResponsiveLayoutProps = Omit<ISmartProps, 'css'>;

export const ResponsiveLayout = React.forwardRef((props: ResponsiveLayoutProps, ref: any) => {
	return <View {...props} ref={ref} />;
});