import React from 'react';
import { ISmartProps } from './types';
import { DrawerSubtitleView, DrawerTitleView, View } from './view';

export type DrawerProps = ISmartProps;

export const Drawer = (props: ISmartProps) => {
	return <View {...props} />;
};

export const DrawerTitle = (props: ISmartProps) => {
	return <DrawerTitleView {...props} />;
};

export const DrawerSubtitle = (props: ISmartProps) => {
	return <DrawerSubtitleView {...props} />;
};

