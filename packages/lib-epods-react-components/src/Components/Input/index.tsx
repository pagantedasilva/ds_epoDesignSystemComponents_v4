import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

export type InputProps = ISmartProps;
export const Input = (props: ISmartProps) => {
	const { readOnly, disabled, ...rest } = props;
	return <View {...rest} readOnly={readOnly} disabled={readOnly && props.type == 'color' ? true : disabled} />;
};
