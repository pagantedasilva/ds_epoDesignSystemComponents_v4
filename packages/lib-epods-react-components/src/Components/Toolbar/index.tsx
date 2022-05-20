import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

export type ToolbarProps = ISmartProps;

export const Toolbar = (props: ToolbarProps) => {
	return <View {...props} />;
};
