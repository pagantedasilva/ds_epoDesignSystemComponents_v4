import React from 'react';
import { View } from './view';
import { ISmartProps } from '@epo/epods-react-components/lib/Components/Skeleton/types';

export type SkeletonProps = Omit<ISmartProps, 'css'>;

export const Skeleton = React.forwardRef((props: SkeletonProps, ref: any) => {
  return <View {...props} ref={ref} />;
});
