import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

export type RadioProps = ISmartProps;

export const Radio = (props: ISmartProps) => {
	return <View {...props} />;
};
