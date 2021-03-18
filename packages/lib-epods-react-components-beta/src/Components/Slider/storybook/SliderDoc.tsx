import { SliderOverrides, State } from 'baseui/slider';
import React, { FC } from 'react';
import { Slider } from '../index';
import { ISmartCustomProps, KIND } from '../types';

export interface IPropTypes extends ISmartCustomProps {
	/**
	 * It indicates the value of the slider.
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
	 * Lets you customize all aspects of the component.
	 */
	overrides?: SliderOverrides;
	/**
	 * It indicates that the slider is disabled.
	 */
	disabled?: boolean;
	/**
	 * Called when slider value is changed.
	 */
	onChange?: (e: State) => any;
	/**
	 * Called when slider value is done changing.
	 */
	onFinalChange?: (e: State) => any;
	/**
	 * Called when slider value is done changing.
	 */
	kind?: KIND[keyof KIND];
}

export const DocSlider: FC<IPropTypes> = props => {
	return <Slider {...props} />;
};

export default React.memo(Slider);
