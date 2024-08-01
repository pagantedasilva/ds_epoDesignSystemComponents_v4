import React, { FC, ReactNode } from 'react';
import { RadioGroup as BaseRadioGroup } from '../index';
import { ISmartCustomProps } from '../types';

export interface IPropTypes extends ISmartCustomProps {
  /**
   * Sets the focus in the element when the page loads
   */
  autoFocus?: boolean;
  /**
   * Radio buttons within the RadioGroup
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
   * Sets the name attribute. If missing, the default attribute is a random ID string
   */
  name?: string;
  /**
   * Calls an onBlur event
   */
  onBlur?: React.FocusEventHandler<HTMLInputElement>;
  /**
   * Calls an onChange event
   */
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  /**
   * Calls an onFocus event
   */
  onFocus?: React.FocusEventHandler<HTMLInputElement>;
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
  /**
   * Passed to the input element value attribute
   */
  value?: string;
}

export const RadioGroup: FC<IPropTypes> = (props) => {
  return <BaseRadioGroup {...props} />;
};

export default React.memo(RadioGroup);
