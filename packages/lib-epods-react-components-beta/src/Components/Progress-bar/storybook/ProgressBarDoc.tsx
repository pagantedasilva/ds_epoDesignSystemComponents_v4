import { ProgressBar } from '../index';
import React, { FC } from 'react';

/**
 * ProgressBars provide cues for actions and events. These fundamental components
 * allow users to process actions or navigate an experience.
 */

export interface IPropTypes {
	children?: React.ReactNode;
	getProgressLabel?: (value: number, successValue: number) => React.ReactNode;
	infinite?: boolean;
	size?: 'medium' | 'small' | 'large';
	showLabel?: boolean;
	steps?: number;
	successValue?: number;
	value?: number;
	name?: string;
	barcolor?: string;
}

export const DocProgressBar: FC<IPropTypes> = (props) => {
    return (
        <ProgressBar {...props}/>
    )
}

export default React.memo(ProgressBar);