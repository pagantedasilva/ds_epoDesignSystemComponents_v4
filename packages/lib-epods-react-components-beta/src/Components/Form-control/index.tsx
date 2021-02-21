import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

export type FormGroupProps = ISmartProps;

export const FormControl = (props: ISmartProps) => {
	return <View {...props} />;
};
