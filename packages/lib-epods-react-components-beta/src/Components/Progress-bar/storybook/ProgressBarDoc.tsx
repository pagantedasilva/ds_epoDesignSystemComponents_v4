import { ProgressBar } from '../index';
import React, { FC } from 'react';
import { ISmartProps } from '../types';

export interface IPropTypes extends ISmartProps {
	/**
	 * Can be used to display a custom label for the progress bar.
	 */
	getProgressLabel?: (value: number, successValue: number) => React.ReactNode;
	/**
	 * Can be used to show the infinite progress bar.
	 */
	infinite?: boolean;
	/**
	 * Renders component in provided size.
	 */
	size?: 'medium' | 'small' | 'large';
	/**
	 * Can be used to show the progress bar label.
	 */
	showLabel?: boolean;
	/**
	 * Defines how many steps the progress bar has.
	 */
	steps?: number;
	/**
	 * A custom completion value.
	 */
	successValue?: number;
	/**
	 * Progress bar value attribute normalized in the 0 to 100 range.
	 */
	value?: number;
}

export const DocProgressBar: FC<IPropTypes> = props => {
	return <ProgressBar {...props} />;
};

export default React.memo(ProgressBar);
