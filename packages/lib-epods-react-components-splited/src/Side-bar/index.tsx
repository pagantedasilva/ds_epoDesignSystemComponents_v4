import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';
import { withStyletron } from '../hoc/withStyletron';

export const EpoSideBar = (props: ISmartProps) => {
	return <View {...props} />;
};

export const SideBar = EpoSideBar;
export const StSideBar = withStyletron(SideBar);
