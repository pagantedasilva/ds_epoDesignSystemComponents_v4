import { Tag as BaseTag } from '../index';
import React, { FC, ReactNode } from 'react';
import { VARIANT } from 'baseui/tag';
import { ISmartCustomProps } from '../types';

export interface IPropTypes extends Omit<ISmartCustomProps, 'kind'> {
  /**
   * Visible label
   */
  children: ReactNode;
  /**
   * If true, adds a close tag icon button
   * */
  closeable?: boolean;
  /**
   * Renders component in a disabled state
   * */
  disabled?: boolean;
  /**
   * Is tag focused
   * */
  isFocused?: boolean;
  /**
   * Is tag hovered
   * */
  isHovered?: boolean;
  /**
   * 	The colour theme to be applied to a Tag
   * */
  customColor?: string;
  /**
   * 	The label colour theme for the Tag
   * */
  textColor?: string;
  /**
   * 	The hover colour for the action button element
   * */
  actionHoverColor?: string;
  /**
   * 	The active colour for the action button element
   * */
  actionActiveColor?: string;
  /**
   * 	The hover colour for the action button element
   * */
  hoverColor?: string;
  /**
   * 	The active colour for the action button element
   * */
  activeColor?: string;
  /**
   * 	The icon colour for the action button element
   * */
  actionIconColor?: string;
  /**
   * Defines the variant of the component
   * @defaults to 'solid'
   * */
  variant?: Exclude<keyof VARIANT, 'light'>;
  /**
   * Text to display in native OS tooltip on long hover
   * */
  title?: string;
  /**
   * Calls an onActionClick event
   * */
  onActionClick?: (e: Event, children?: ReactNode) => void;
  /**
   * Calls an onActionKeyDown  event
   * */
  onActionKeyDown?: (e: Event, children?: ReactNode) => void;
  /**
   * Calls an onClick event
   * */
  onClick?: (event: Event) => any;
  /**
   * Calls an onKeyDown event
   * */
  onKeyDown?: (event: Event) => any;
  /**
   * TODO: Kind
   */
  kind?: 'neutral' | 'positive' | 'warning' | 'negative';
}

export const Tag: FC<IPropTypes> = (props) => {
  return <BaseTag {...props} />;
};

export default React.memo(Tag);
