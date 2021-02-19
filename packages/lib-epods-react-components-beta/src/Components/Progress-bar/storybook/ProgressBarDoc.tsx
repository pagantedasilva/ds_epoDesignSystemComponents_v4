import { ProgressBar } from '../index';
import React, { FC } from 'react';

export interface IPropTypes {
	children?: React.ReactNode;
	getProgressLabel?: (value: number, successValue: number) => React.ReactNode;
	infinite?: boolean;
	size?: 'medium' | 'small' | 'large';
	showLabel?: boolean;
	steps?: number;
	successValue?: number;
	value?: number;
	className?: string;
	"aria-attrs"?: string;
	"data-attrs"?: string;
	barcolor?: string;
}

export const DocProgressBar: FC<IPropTypes> = (props) => {
    return (
        <ProgressBar {...props}/>
    )
}

export default React.memo(ProgressBar);