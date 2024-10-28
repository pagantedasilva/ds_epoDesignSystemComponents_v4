import React, { FC } from 'react';
import { MIcon } from '../index';
import { IIcon } from '../types';

export interface IPropTypes extends IIcon {
  /**
   * Sets the id attribute to the root or the main interactive element (if it exists)
   */
  id?: string;
  /**
   * Sets the title attribute
   */
  title?: string;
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
   * Sets the role attribute
   */
  role?: string;

  /**
   * Sets the className property
   */
  className?: string;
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

export const DocMIcon: FC<IPropTypes> = (props) => {
  return <MIcon {...props} />;
};

export default React.memo(MIcon);
