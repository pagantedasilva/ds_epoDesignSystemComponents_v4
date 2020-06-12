import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';
import { withPermissionsProps } from '../../hoc/withPermissions';
import { withStyletron } from '../../hoc/withStyletron';

type EpoType = ISmartProps & withPermissionsProps;

export const EpoSideBar = (props: EpoType) => {
	return <View {...props} />;
};

export const SideBar = EpoSideBar;
export const StSideBar = withStyletron(SideBar);
