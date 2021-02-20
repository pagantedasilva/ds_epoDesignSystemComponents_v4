import React from 'react';
import { ISmartProps, KIND as IKind } from './types';
import { View } from './view';

export type DialogProps = ISmartProps;
export type KIND = IKind;

export const EpoFeedback = (props: ISmartProps) => {
	return <View {...props} />;
};

export const Feedback = EpoFeedback;
