import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

export type SideCanvasProps = Omit<ISmartProps, 'css'>;

export const SideCanvas = React.forwardRef((props: SideCanvasProps, ref: any) => {
  return <View {...props} ref={ref} />;
});
