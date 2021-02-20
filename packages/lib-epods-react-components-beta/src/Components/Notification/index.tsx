import React from 'react';
import { ISmartProps, KIND as IKind } from './types';
import { View } from './view';

export type NotificationProps = ISmartProps;
export type KIND = IKind;

export const Notification = (props: ISmartProps) => {
	return <View {...props} />;
};
