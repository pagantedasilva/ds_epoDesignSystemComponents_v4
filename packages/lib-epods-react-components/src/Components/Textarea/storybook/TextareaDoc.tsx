import React, { FC, ReactNode } from 'react';
import { Textarea as BaseTextarea } from '../index';
import { ISmartCustomProps } from '../types';

export interface IPropTypes extends ISmartCustomProps {
  /**
   * Sets the aria-label attribute.
   */
  'aria-label'?: string;
  /**
   * Sets the aria-describedby attribute.
   */
  'aria-describedby'?: string;
  /**
   * Sets the aria-describedby attribute.
   */
  'aria-labelledby'?: string;
  /**
   * Renders component in error state
   */
  error?: boolean;
  /**
   * Renders component in warning state
   */
  warning?: boolean;
  /**
   * Renders component in positive state
   */
  positive?: boolean;
  /**
   * Placeholder for the textarea
   */
  placeholder?: string;
  /**
   * Defines the size (scale) of dropdown menu items. See the Menu component API.
   */
  //size?: 'mini' | 'default' | 'compact' | 'large' | undefined; // SIZE[keyof SIZE];
  /**
   * Sets the focus in the element on first mount
   */
  autoFocus?: boolean;
  /**
   * If true, adds a clear textarea icon button
   */
  clearable?: boolean;
  /**
   * Renders component in disabled state
   */
  disabled?: boolean;
  /**
   * Renders component in readonly state.
   */
  readOnly?: boolean;
  /**
   * A regex that is used to validate the value of the input on form submission
   */
  pattern?: string;
  /**
   * A reference to access an input element
   */
  inputRef?: React.Ref<HTMLTextAreaElement>;
  /**
   * Sets the name attribute
   */
  name?: string;
  /**
   * Set the phantom input kind
   */
  phantom?: boolean;
  /**
   * Calls an onBlur event
   */
  onBlur?: React.FocusEventHandler<HTMLTextAreaElement>;
  /**
   * Calls an onChange event
   */
  onChange?: React.FormEventHandler<HTMLTextAreaElement>;
  /**
   * Calls an onKeyDown event
   */
  onKeyDown?: React.KeyboardEventHandler<HTMLTextAreaElement>;
  /**
   * Calls an onKeyPress event
   */
  onKeyPress?: React.KeyboardEventHandler<HTMLTextAreaElement>;
  /**
   * Calls an onKeyUp event
   */
  onKeyUp?: React.KeyboardEventHandler<HTMLTextAreaElement>;
  /**
   * Calls an onFocus event
   */
  onFocus?: React.FocusEventHandler<HTMLTextAreaElement>;
  /**
   * Renders component in required state
   */
  required?: boolean;
  /**
   * The value of the textarea
   */
  value?: string | number;
  //clearOnEscape?: boolean;
  /**
   * Defines the size of the component
   */
  size?: 'default' | 'large' | 'compact' | 'mini';
}

export const Textarea: FC<IPropTypes> = (props) => {
  return <BaseTextarea {...props} />;
};

export default React.memo(Textarea);
