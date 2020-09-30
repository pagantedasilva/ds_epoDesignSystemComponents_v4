import React, { Component } from 'react';
import { ISmartProps, ISmartState } from './types';
import { withPermissionsProps } from '../../hoc/withPermissions';

type PropsType = ISmartProps & withPermissionsProps;
//export const DocProgressBar: FC<ISmartProps & withPermissionsProps> = _props => (<></>);

/**
 * Indicates a wait time for actions - either within an experience flow or loading data.
 *
 *	Accessibility
 *
 *    The progress bar always sets role="progressbar"
 *
 *    When infinite is false (the progress bar is determinate), these determinate aria tags are set:
 *        aria-valuenow={value}
 *        aria-valuemin={0}
 *        aria-valuemax={100}
 *
 *    It's important to normalize the value in the range 0 - 100 to properly support screen-reader users. You can apply this formula:
 *       (value - MIN) * 100 / (MAX - MIN)
 */
export class DocProgressBar extends Component<IPropTypes, ISmartState> {
	static defaultProps = {};

	render() {
		return <></>;
	}
}

interface IPropTypes {
	/**
	 * Error message for screen-reader users.
	 */
	errorMessage?: string;
	/**
	 * Can be used to display a custom label for the progress bar.
	 */
	getProgressLabel?: (value?: number) => any;
	/**
	 * Can be used to show the infinite progress bar.
	 */
	infinite?: boolean;
	/**
	 * Can be used to show the progress bar label.
	 */
	showLabel?: boolean;
	/**
	 * Defines how many steps the progress bar has. Defaults to 1.
	 */
	steps?: number;
	/**
	 * A custom completion value. Will be removed in v11.
	 */
	successValue?: number;
	/**
	 * Progress bar value attribute normalized in the 0 to 100 range.
	 */
	value?: number;
	/**
	 * max value
	 */
	max?: number;
	/**
	 * Select between thin or thick bar
	 */
	barType?: 'default' | 'thick';
	/**
	 * name attribute
	 */
	name?: string;
	/**
	 * Add space to the component
	 */
	spacing?:
		| 'space-inset-xs'
		| 'space-inset-s'
		| 'space-inset-m'
		| 'space-inset-l'
		| 'space-inset-xl'
		| 'space-inset-squish-s'
		| 'space-inset-squish-m'
		| 'space-inset-squish-l'
		| 'space-inset-strech-s'
		| 'space-inset-strech-m'
		| 'space-stack-xs'
		| 'space-stack-s'
		| 'space-stack-m'
		| 'space-stack-l'
		| 'space-stack-xl'
		| 'space-inline-xs'
		| 'space-inline-s'
		| 'space-inline-m'
		| 'space-inline-l'
		| 'space-inline-xl';
}
