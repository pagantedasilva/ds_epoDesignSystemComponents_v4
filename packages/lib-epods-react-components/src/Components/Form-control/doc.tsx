import React, { Component, ReactNode } from 'react';
import { FormControlState } from 'baseui/form-control';

/**
 * The FormControl component adds a label and caption for its child control. If an error message is passed it renders that message in place of the caption.
 * Note, the FormControl expects a single child component. If that child has an id prop, the label in the form control will assign the htmlFor accordingly
 */
export class DocFormControl extends Component<IPropTypes, FormControlState> {
  static defaultProps = {};

  render() {
    return <></>;
  }
}

interface IPropTypes {
  /**
   * A caption rendered below the input field.
   */
  caption?: () => ReactNode;

  /**
   * Content wrapped by FormControl.
   */
  children?: ReactNode;

  /**
   * Displays label in light gray color if true.
   */
  disabled?: boolean;

  /**
   * Error state of the input. If an error prop passed it will be rendered in place of caption as an error message.
   */
  error?: () => ReactNode;

  /**
   * The id of the related form element. Defaults to the id property of the child, if any.
   */
  htmlFor?: string;

  /**
   * A label rendered above the input field.
   */
  label?: string;

  /**
   * Positive state of the input. If an error prop passed it will be rendered in place of positive as an error message.
   */
  positive?: () => ReactNode;

  /**
   * Add a required indicator at the end of the label.
   */
  required?: boolean;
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
