import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';
import { KIND as _KIND } from './types';

export type KIND = _KIND;

export type SliderProps = ISmartProps;
export const Slider = (props: ISmartProps) => {
	return <View {...props} />;
};
