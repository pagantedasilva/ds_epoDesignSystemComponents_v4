import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

export type { KIND, SIZE, ROLE, CLOSE_SOURCE } from './types'
export type DialogProps = ISmartProps;

export const Dialog = (props: ISmartProps) => {
	return <View {...props} />;
};

export { DialogFooter } from './view'
