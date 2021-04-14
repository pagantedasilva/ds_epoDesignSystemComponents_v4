import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

export type TagProps = ISmartProps;

export const Tag = (props: TagProps) => {
	return <View {...props} />;
};
