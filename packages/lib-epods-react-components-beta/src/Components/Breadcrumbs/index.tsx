import React from 'react';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';
import { ISmartProps } from './types';
import { View } from './view';

type EpoType = ISmartProps & withPermissionsProps;

export const EpoBreadcrumbs = (props: EpoType) => {
	return <View {...props} />;
};

export const Breadcrumbs = EpoBreadcrumbs;
