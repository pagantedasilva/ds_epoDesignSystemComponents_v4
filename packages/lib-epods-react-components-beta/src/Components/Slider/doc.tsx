import React, { Component } from 'react';
import { ISmartProps, ISmartState } from './types';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';

type PropsType = ISmartProps & withPermissionsProps;
//export const DocSlider: FC<ISmartProps & withPermissionsProps> = _props => (<></>);

/**
 * Control input with sliding axis to choose a single value or range between min and max values.

	There are two slider options in Base that allow users to select a single value or a range. Each slider has a primary control handle that cues user interaction.
	Accessibility

	Slider sets these attributes:

		role="slider"
		aria-valuemin
		aria-valuemax
		aria-valuenow

	Thumbs can be focused and controlled by the keyboard:

		tab and shift+tab to focus thumbs
		arrow up or arrow right or k to increase the thumb value by one step
		arrow down or arrow left or j to decrease the thumb value by one step
		page up to increase the thumb value by ten steps
		page down to decrease the thumb value by ten steps

	The component is also optimized for iOS and Android devices.
 */
export class DocSlider extends Component<IPropTypes, ISmartState> {
	static defaultProps = {};

	render() {
		return <></>;
	}
}

interface IPropTypes {
	/**
	 * Slider value.
	 */
	value: number[];
	/**
	 * The minimum allowed value of the slider. Cannot not be bigger than max.
	 */
	min?: number;
	/**
	 * The maximum allowed value of the slider. Cannot not be smaller than min.
	 */
	max?: number;
	/**
	 * The granularity the slider can step through value. Default step is 1.
	 */
	step?: number;
	/**
	 * True when all tabs are disabled.
	 */
	disabled?: boolean;
	/**
	 * Called when slider value is changed.
	 */
	onChange?: (e: Event) => any;
	/**
	 * Called when slider value is done changing.
	 */
	onFinalChange?: (e: Event) => any;
	/**
	 *
	 */
	sliderType?: string;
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
