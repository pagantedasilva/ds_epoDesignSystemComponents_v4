import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

export type FileInputProps = Omit<Omit<ISmartProps, 'css'>, '$style'>;

export const FileInput = React.forwardRef((props: FileInputProps, ref: any) => {
	return <View {...props} ref={ref} />;
});
