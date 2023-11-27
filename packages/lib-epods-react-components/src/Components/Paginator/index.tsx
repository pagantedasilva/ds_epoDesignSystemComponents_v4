import React from 'react';
import { IDummyProps } from './types';
import { View } from './view';

export type PaginatorProps = Omit<IDummyProps, 'css'>;
export const Paginator = React.forwardRef((props: PaginatorProps, ref: any) => {
	return <View {...props} rootRef={ref} />;
});
