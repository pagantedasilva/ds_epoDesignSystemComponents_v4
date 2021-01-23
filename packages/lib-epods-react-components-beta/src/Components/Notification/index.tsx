import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';

type EpoType = ISmartProps & withPermissionsProps;

export const EpoNotification = (props: EpoType) => {
	return <View {...props} />;
};

export const Notification = EpoNotification;
