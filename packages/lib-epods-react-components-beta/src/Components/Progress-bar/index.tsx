import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

export type ProgressBarProps = ISmartProps;

export const ProgressBar = (props: ISmartProps) => {
	return <View {...props} />;
};
