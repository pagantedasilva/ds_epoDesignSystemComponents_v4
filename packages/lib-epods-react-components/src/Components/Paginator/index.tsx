import React from 'react';
import { IDummyProps } from './types';
import { View } from './view';

export type PaginatorProps = IDummyProps;
export const Paginator = React.forwardRef((props: PaginatorProps, ref: any) => {
  return <View {...props} ref={ref} />;
});
