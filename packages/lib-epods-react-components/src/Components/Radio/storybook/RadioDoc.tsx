import { Radio } from '../index';
import React, { FC, ReactNode } from 'react';
import { ISmartCustomProps } from '../types';

export interface IPropTypes extends ISmartCustomProps {
  /**
   * Label of the radio input.
   */
  children?: React.ReactNode;
  /**
   * Optional caption for the radio input.
   */
  description?: string;
  /**
   * Renders component in the disabled state.
   */
  disabled?: boolean;
  /**
   * Triggered with onMouseDown event.
   */
  onMouseDown?: React.MouseEventHandler<HTMLInputElement>;
  /**
   * Triggered with onMouseDown event.
   */
  onMouseUp?: React.MouseEventHandler<HTMLInputElement>;
  /**
   * Value of the radio input.
   */
  value?: string;
  /**
   * A ref to access an input element.
   */
  inputRef?: React.Ref<HTMLInputElement>;
}

export const DocRadio: FC<IPropTypes> = (props) => {
  return <Radio {...props} />;
};

export default React.memo(Radio);
