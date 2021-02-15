import React from 'react';
import { IPropTypes } from './storybook/RadioDoc';
import { ISmartProps } from './types';
import { View } from './view';

export type RadioProps = IPropTypes;

export const Radio = (props: ISmartProps) => {
	return <View {...props} />;
};
