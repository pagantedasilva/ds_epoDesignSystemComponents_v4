import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

export type ButtonGropuProps = ISmartProps;
export const ButtonGroup = (props: ISmartProps) => {
	return <View {...props} />;
};
