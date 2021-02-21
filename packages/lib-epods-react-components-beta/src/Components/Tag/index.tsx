import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';

export type TagProps = ISmartProps & withPermissionsProps;

export const Tag = (props: TagProps) => {
	return <View {...props} />;
};
