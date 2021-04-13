import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

export const DataTree = (props: ISmartProps) => {
	const { ...rest } = props;
	return <View ref={props.forwardedRef} {...rest} />;
};
