import React from 'react';
import { Client as Styletron } from 'styletron-engine-atomic';
import { ISmartProps } from './types';
import { EpoShell } from './view';
import './styles.scss';

export type ShellProps = ISmartProps;
const engine = new Styletron({ prefix: 'epo_' });

export const Shell = (props: ISmartProps) => {
	return <EpoShell {...props} />;
};
