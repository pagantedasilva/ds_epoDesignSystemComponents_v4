import React from 'react';
import {
	ISmartProps,
	SIZE as ISize,
	SIZE_WIDTHS as ISizeWidths,
	ROLE as IRole,
	CLOSE_SOURCE as IColseSource,
} from './types';
import { View } from './view';

export type DialogProps = ISmartProps;
export type SIZE = ISize;
export type SIZE_WIDTHS = ISizeWidths;
export type ROLE = IRole;
export type CLOSE_SOURCE = IColseSource;

export const Dialog = (props: ISmartProps) => {
	return <View {...props} />;
};
