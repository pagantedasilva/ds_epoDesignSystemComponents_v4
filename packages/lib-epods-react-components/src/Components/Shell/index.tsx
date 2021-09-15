import React from 'react';
import { ISmartProps } from './types';
import { EpoShell } from './view';

export type ShellProps = ISmartProps;

export const Shell = (props: ISmartProps) => {
	return <EpoShell {...props} />;
};
