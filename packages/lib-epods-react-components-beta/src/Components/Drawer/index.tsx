import React from 'react';
import { ISmartProps } from './types';
import { DrawerSubtitleView, DrawerTitleView, View } from './view';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';

type EpoType = ISmartProps & withPermissionsProps;

export const Drawer = (props: EpoType) => {
	return <View {...props} />;
};

export const DrawerTitle = (props: EpoType) => {
	return <DrawerTitleView {...props} />;
};

export const DrawerSubtitle = (props: EpoType) => {
	return <DrawerSubtitleView {...props} />;
};

