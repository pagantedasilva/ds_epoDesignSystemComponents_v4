import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

export type DropdownButtonProps = ISmartProps;

export const DropdownButton = (props: ISmartProps) => {
	return <View {...props} />;
};
