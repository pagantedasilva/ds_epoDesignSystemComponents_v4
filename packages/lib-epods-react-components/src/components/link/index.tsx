import React from 'react';
import { ISmartProps, IOpenInterface } from './types';
import View from './view';
import { withPermissionsProps } from '../../hoc/withPermissions';

type EpoType = ISmartProps & withPermissionsProps;

export const EpoLink = (props: EpoType & IOpenInterface) => {
	return <View {...props} />;
};

export const Link = EpoLink;
