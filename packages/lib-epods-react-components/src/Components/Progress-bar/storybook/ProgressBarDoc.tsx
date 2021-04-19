import { ProgressBar } from '../index';
import React, { FC } from 'react';
import { ISmartProps } from '../types';

export interface IPropTypes extends ISmartProps {
	/**
	 * Allows to display a custom label
	 */
	getProgressLabel?: (value: number, successValue: number) => React.ReactNode;
	/**
	 * Shows an infinite progress bar
	 */
	infinite?: boolean;
	/**
	 * Renders component in provided size.
	 */
	size?: 'medium' | 'small' | 'large';
	/**
	 * Shows the progress bar label
	 */
	showLabel?: boolean;
	/**
	 * Defines how many steps the progress bar has
	 */
	steps?: number;
	/**
	 * Sets a custom completion value
	 */
	successValue?: number;
	/**
	 * Progress bar value attribute normalized in the 0 to 100 range
	 */
	value?: number;
}

export const DocProgressBar: FC<IPropTypes> = props => {
	return <ProgressBar {...props} />;
};

export default React.memo(ProgressBar);
