import React from 'react';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';
import { ISmartProps } from './types';
import { View } from './view';

type EpoType = ISmartProps & withPermissionsProps;

export const EpoDialog = (props: EpoType) => {
	return <View {...props} />;
};

export const Dialog = EpoDialog;
