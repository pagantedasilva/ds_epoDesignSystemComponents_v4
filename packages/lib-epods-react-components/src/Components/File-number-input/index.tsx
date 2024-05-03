import React from 'react';
import { ISmartProps, TContextMenuItems } from './types';
import { View } from './view';

export type FileNumberInputProps = Omit<Omit<ISmartProps, 'css'>, '$style'>;
export type  { TContextMenuItems }; 

export const FileNumberInput = React.forwardRef((props: FileNumberInputProps, ref: any) => {
	return <View {...props} ref={ref} />;
});
