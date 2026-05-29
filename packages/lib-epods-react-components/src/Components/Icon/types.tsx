import { ReactNode } from 'react';

export interface IIcon extends React.ComponentPropsWithRef<'i'> {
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
  tabindex?: string | number;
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
  /**
   * Sets for attribute.
   */
  for?: string;
  /**
   * Sets the icon type
   */
  icon?: ReactNode;
  /**
   * Sets the icon type
   * @default 'small'
   */
  size?: 'x-small' | 'small' | 'medium' | 'large' | 'x-large' | (string & Record<never, never>);
  /**
   * Sets the custom color
   * @default 'inherit'
   */
  color?:
    | 'success'
    | 'error'
    | 'warning'
    | 'info'
    | /** @deprecated use 'success' */ 'validated'
    | /** @deprecated use 'info' */ 'information'
    | (string & Record<never, never>);
  /**
   * Sets the style
   */
  style?: any;
  /**
   * A11y focusable props
   */
  focusable?: boolean;
}

export interface IIconSVG {
  icon: string;
  size?: string;
  color?: string;
  for?: string;
  className?: string;
  style?: any;
}
