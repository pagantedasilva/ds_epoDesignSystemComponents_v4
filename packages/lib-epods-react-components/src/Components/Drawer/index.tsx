import React, { ReactNode } from 'react';
import { ISmartProps } from './types';
import { DrawerSubtitleView, DrawerTitleView, View } from './view';

export type DrawerProps = Omit<ISmartProps, 'css'>;

export const Drawer = React.forwardRef((props: DrawerProps, ref: any) => {
	return <View {...props} ref={ref} />;
});

export const DrawerTitle = (props: ISmartProps) => {
	return <DrawerTitleView {...props} children={props.children as ReactNode} />;
};

export const DrawerSubtitle = (props: ISmartProps) => {
	return <DrawerSubtitleView {...props} children={props.children as ReactNode} />;
};
