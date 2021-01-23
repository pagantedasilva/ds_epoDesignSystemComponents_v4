import React from 'react';

import { ISmartProps } from './types';
import { View } from './view';

import { withPermissionsProps, withPermissions } from '../../Utilities/hoc/withPermissions';

type EpoType = ISmartProps & withPermissionsProps;

export const EpoTag = (props: EpoType) => {
	return <View {...props} />;
};

export const Tag = withPermissions(EpoTag);
