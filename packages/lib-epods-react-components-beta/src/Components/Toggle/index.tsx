import React from 'react';
import { View } from './view';
import { ISmartProps } from './types';

export type RadioProps = ISmartProps;

export const Toggle = (props: ISmartProps) => {
	return <View aria-label="toggle" {...props} />;
};
