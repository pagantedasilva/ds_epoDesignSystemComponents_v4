import { ProgressBar } from '../index';
import React, { FC } from 'react';
import { ISmartProps } from '../types';

export interface IPropTypes extends ISmartProps {
	children?: React.ReactNode;
	getProgressLabel?: (value: number, successValue: number) => React.ReactNode;
	infinite?: boolean;
	size?: 'medium' | 'small' | 'large';
	showLabel?: boolean;
	steps?: number;
	successValue?: number;
	value?: number;
}

export const DocProgressBar: FC<IPropTypes> = props => {
	return <ProgressBar {...props} />;
};

export default React.memo(ProgressBar);
