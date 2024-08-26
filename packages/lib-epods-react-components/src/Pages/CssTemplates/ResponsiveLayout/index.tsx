import React, { forwardRef } from 'react';
import { ISmartProps } from './types';
import { View } from './view';

export type ResponsiveLayoutProps = Omit<ISmartProps, 'css'>;

export const ResponsiveLayout = forwardRef<HTMLDivElement, ResponsiveLayoutProps>((props, ref) => {
  return <View {...props} ref={ref} />;
});
