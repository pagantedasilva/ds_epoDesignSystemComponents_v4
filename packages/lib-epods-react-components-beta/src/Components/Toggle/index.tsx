import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';
import { withPermissions } from '../../Utilities/hoc/withPermissions';

export const EpoToggle = (props: ISmartProps) => {
	return <View ariaLabel="toggle" {...props} />;
};

export const Toggle = withPermissions(EpoToggle);
