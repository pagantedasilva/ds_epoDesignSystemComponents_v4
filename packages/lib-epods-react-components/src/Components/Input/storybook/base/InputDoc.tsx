import React, { FC, ReactNode } from 'react';
import { Input as BaseInput } from '../../index';
import { ISmartCustomProps } from '../../types';

export interface IPropTypes extends ISmartCustomProps {
  /**
   * The value of the input
   */
  value?: string | number;
  /**
   * If true, adds a clear input icon button
   */
  clearable?: boolean;
  /**
   * Renders component in disabled state
   */
  disabled?: boolean;
  /**
   * Renders component in readonly state
   */
  readOnly?: boolean;
  /**
   * Defines the size of the component
   */
  size?: 'default' | 'large' | 'compact' | 'mini';
  /**
   * Placeholder for the input
   */
  placeholder?: string;
  /**
   * Renders component in positive state
   */
  positive?: boolean;
  /**
   * Renders component in error state
   */
  error?: boolean;
  /**
   * Renders component in warning state
   */
  warning?: boolean;
  /**
   * Sets the type attribute
   */
  type?: 'text' | 'number' | 'password' | 'color';
  /**
   * If true, clears the input when the Escape button is pressed with the input focused
   */
  clearOnEscape?: boolean;
  /**
   * A hint for the type of data that might be entered by the user while editing the element or its contents
   */
  inputMode?: string;
  /**
   * A regex that is used to validate the value of the input on form submission
   */
  pattern?: string;
  /**
   * Renders component in required state
   */
  required?: boolean;
  /**
   * Determines if browser should provide value suggestions
   */
  autoComplete?: string;
  /**
   * Sets the focus in the element when the component renders
   */
  autoFocus?: boolean;
  /**
   * Maximun value when used as input type=number
   */
  max?: number;
  /**
   * Maximun number of characters accepted in the input element
   */
  maxLength?: number;
  /**
   * Minimun value when used as input type=number
   */
  min?: number;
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
   * Calls an onKeyDown event
   */
  onKeyDown?: React.KeyboardEventHandler<HTMLInputElement>;
  /**
   * Calls an onKeyPress event
   */
  onKeyPress?: React.KeyboardEventHandler<HTMLInputElement>;
  /**
   * Calls an onKeyUp event
   */
  onKeyUp?: React.KeyboardEventHandler<HTMLInputElement>;
  /**
   * Sets the id attribute to the root or the main interactive element (if it exists)
   */
  //id?: string;
  /**
   * Sets the name attribute
   */
  name?: string;
  /**
   * A reference to access an input element
   */
  inputRef?: any;
  /**
   * Sets the tabindex attribute
   */
  tabIndex?: number;
  /**
   * Sets the className property
   */
  // className?: string;
  /**
   * Sets aria-errormessage attribute.
   */
  'aria-errormessage'?: string;
  /**
   * Sets aria-describedby attribute.
   */
  'aria-describedby'?: string;
  /**
   * Sets aria-label attribute.
   */
  'aria-label'?: string;
  /**
   * Sets aria-labelledby attribute.
   */
  'aria-labelledby'?: string;
}

export const Input: FC<IPropTypes> = (props) => {
  return <BaseInput {...(props as any)} />;
};

export default React.memo(Input);
