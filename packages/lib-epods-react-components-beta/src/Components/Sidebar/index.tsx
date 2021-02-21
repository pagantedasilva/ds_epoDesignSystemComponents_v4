import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

export type SideBarProps = ISmartProps;

export const SideBar = (props: ISmartProps) => {
	return <View {...props} />;
};
