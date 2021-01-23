import React from 'react';
import { ISmartProps, IOpenInterface } from './types';
import { View } from './view';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';

type EpoType = ISmartProps & withPermissionsProps;

export const Link = (props: EpoType & IOpenInterface) => {
	return <View {...props} />;
};

