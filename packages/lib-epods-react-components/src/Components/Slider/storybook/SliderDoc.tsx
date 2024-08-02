import { SliderOverrides, State } from 'baseui/slider';
import React, { FC } from 'react';
import { Slider as BaseSlider } from '../index';
import { ISmartCustomProps, KIND } from '../types';

export interface IPropTypes extends ISmartCustomProps {
  /**
   * Value of the slider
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
   * The granularity the slider can step through value
   */
  step?: number;
  /**
   * Renders component in disabled state
   */
  disabled?: boolean;
  /**
   * Calls a onChange event
   */
  onChange?: (e: State) => any;
  /**
   * Calls a onChange event (range values)
   */
  onFinalChange?: (e: State) => any;
  /**
   * Defines the variant of the component
   */
  kind?: KIND[keyof KIND];
}

export const Slider: FC<IPropTypes> = (props) => {
  return <BaseSlider {...props} />;
};

export default React.memo(Slider);
