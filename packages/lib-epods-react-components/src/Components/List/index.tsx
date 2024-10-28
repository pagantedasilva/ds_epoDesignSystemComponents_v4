import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

export type ListProps = Omit<ISmartProps, 'css'>;

export const List = React.forwardRef((props: ListProps, ref: any) => {
  return <View {...props} ref={ref} />;
});

export { BasicItem, SplitItem, SubListItem } from '../Item';
