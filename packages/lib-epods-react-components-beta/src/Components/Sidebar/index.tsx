import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

export const EpoSideBar = (props: ISmartProps) => {
	return <View {...props} />;
};

export const SideBar = EpoSideBar;
