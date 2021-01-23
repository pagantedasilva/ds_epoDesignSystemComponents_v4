import React, { Component } from 'react';
import { ISmartProps, ISmartState } from './types';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';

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
		| 'space-stack-xs'
		| 'space-stack-s'
		| 'space-stack-m'
		| 'space-stack-l'
		| 'space-stack-xl'
		| 'space-inline-xs'
		| 'space-inline-s'
		| 'space-inline-m'
		| 'space-inline-l'
		| 'space-inline-xl'
		| 'm-0'
		| 'm-xs'
		| 'm-s'
		| 'm-m'
		| 'm-l'
		| 'm-xl'
		| 'm-auto'
		| 'mx-0'
		| 'mx-xs'
		| 'mx-s'
		| 'mx-m'
		| 'mx-l'
		| 'mx-xl'
		| 'mx-auto'
		| 'my-0'
		| 'my-xs'
		| 'my-s'
		| 'my-m'
		| 'my-l'
		| 'my-xl'
		| 'my-auto'
		| 'mt-0'
		| 'mt-xs'
		| 'mt-s'
		| 'mt-m'
		| 'mt-l'
		| 'mt-xl'
		| 'mt-auto'
		| 'mr-0'
		| 'mr-xs'
		| 'mr-s'
		| 'mr-m'
		| 'mr-l'
		| 'mr-xl'
		| 'mr-auto'
		| 'mb-0'
		| 'mb-xs'
		| 'mb-s'
		| 'mb-m'
		| 'mb-l'
		| 'mb-xl'
		| 'mb-auto'
		| 'ml-0'
		| 'ml-xs'
		| 'ml-s'
		| 'ml-m'
		| 'ml-l'
		| 'ml-xl'
		| 'ml-auto'
		| 'm-n-xs'
		| 'm-n-s'
		| 'm-n-m'
		| 'm-n-l'
		| 'm-n-xl'
		| 'mx-n-xs'
		| 'mx-n-s'
		| 'mx-n-m'
		| 'mx-n-l'
		| 'mx-n-xl'
		| 'my-n-xs'
		| 'my-n-s'
		| 'my-n-m'
		| 'my-n-l'
		| 'my-n-xl'
		| 'mt-n-xs'
		| 'mt-n-s'
		| 'mt-n-m'
		| 'mt-n-l'
		| 'mt-n-xl'
		| 'mr-n-xs'
		| 'mr-n-s'
		| 'mr-n-m'
		| 'mr-n-l'
		| 'mr-n-xl'
		| 'mb-n-xs'
		| 'mb-n-s'
		| 'mb-n-m'
		| 'mb-n-l'
		| 'mb-n-xl'
		| 'ml-n-xs'
		| 'ml-n-s'
		| 'ml-n-m'
		| 'ml-n-l'
		| 'ml-n-xl';
}
