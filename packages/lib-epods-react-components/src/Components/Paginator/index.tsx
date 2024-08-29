import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

export type PaginatorProps = Omit<ISmartProps, 'css'>;
export const Paginator = React.forwardRef((props: PaginatorProps, ref: any) => {
  return <View {...props} rootref={ref} />;
});
