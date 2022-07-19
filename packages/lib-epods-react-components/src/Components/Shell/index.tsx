import React from 'react';
import { ISmartProps } from './types';
import { EpoShell } from './view';

export type ShellProps = Omit<ISmartProps, 'css'>;

export const Shell = (props: ISmartProps) => {
	return <EpoShell {...props} />;
};
