import React from 'react';
import { IDummyProps } from './types';
import { View } from './view';

export type DropdownButtonProps = Omit<IDummyProps, 'css'>;

export const DropdownButton = React.forwardRef((props: DropdownButtonProps, ref: any) => {
	return <View {...props} ref={ref} />;
});
