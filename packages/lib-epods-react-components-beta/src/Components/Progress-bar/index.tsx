import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

type EpoType = ISmartProps;

export const ProgressBar = (props: EpoType) => {
	return <View {...props} />;
};
