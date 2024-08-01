import React, { FC, ReactNode } from 'react';
import { Toggle as BaseToggle } from '../index';
import { ISmartCustomProps } from '../types';

export interface IPropTypes extends ISmartCustomProps {
  /**
   * Sets the focus in the element on the first mount
   */
  autoFocus?: boolean;
  /**
   * Renders component in checked state
   */
  checked?: boolean;
  /**
   * Label for the toggle
   */
  children?: ReactNode;
  /**
   * Renders component in disabled state
   */
  disabled?: boolean;
  /**
   * Renders component in error state
   */
  error?: boolean;
  /**
   * A reference to access an input element
   */
  inputRef?: React.Ref<HTMLInputElement>;
  /**
   * Determines how to position the label relative to the toggle
   */
  labelPlacement?: 'left' | 'right';
  /* */
  innerLabels?: [string, string];
  /**
   * Calls an onBlur event
   */
  onBlur?: React.FocusEventHandler<HTMLInputElement>;
  /**
   * Calls an onChange event
   */
  onChange?: React.FormEventHandler<HTMLInputElement>;
  /**
   * Calls an onFocus event
   */
  onFocus?: React.FocusEventHandler<HTMLInputElement>;
  /**
   * Calls an onMouseDown event
   */
  onMouseDown?: React.MouseEventHandler<HTMLInputElement>;
  /**
   * Calls an onMouseUp event
   */
  onMouseUp?: React.MouseEventHandler<HTMLInputElement>;
  /**
   * Calls an onMouseEnter event
   */
  onMouseEnter?: React.MouseEventHandler<HTMLInputElement>;
  /**
   * Calls an onMouseLeave event
   */
  onMouseLeave?: React.MouseEventHandler<HTMLInputElement>;
  /**
   * Renders component in required state
   */
  required?: boolean;
}

export const Toggle: FC<IPropTypes> = (props) => {
  return <BaseToggle {...props} />;
};

export default React.memo(Toggle);
