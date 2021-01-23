import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';

export type DatepickerProps = ISmartProps & withPermissionsProps;

export const Datepicker = (props: DatepickerProps) => {
	return <View {...props} />;
};

