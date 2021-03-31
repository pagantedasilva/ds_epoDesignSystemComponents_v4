import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

export type ButtonProps = ISmartProps;

export const Button = (props: any) => {
	return <View {...props} />;
};
