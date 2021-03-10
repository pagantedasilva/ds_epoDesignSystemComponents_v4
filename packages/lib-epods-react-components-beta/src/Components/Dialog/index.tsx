import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';
import { KIND as _KIND } from './types';
import { SIZE as _SIZE } from './types';
import { ROLE as _ROLE } from './types';
import { CLOSE_SOURCE as _CLOSE_SOURCE } from './types';

export type KIND = _KIND;
export type SIZE = _SIZE;
export type ROLE = _ROLE;
export type CLOSE_SOURCE = _CLOSE_SOURCE;

export type DialogProps = ISmartProps;

export const Dialog = (props: ISmartProps) => {
	return <View {...props} />;
};

export { DialogFooter } from './view';
