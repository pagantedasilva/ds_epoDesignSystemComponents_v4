import { Panel as BasePanel } from '../index';
import React, { FC, ReactNode } from 'react';
import { ISmartCustomProps } from '../types';

export interface IPropTypes extends ISmartCustomProps {
  /**
   * Renders component in disabled state
   */
  disabled?: boolean;
  /**
   * Calls an onChange event
   */
  onChange?: (args: { expanded: boolean }) => any;
  /**
   * Calls an onClick event
   */
  onClick?: (e: Event) => any;
  /**
   * Calls an onKeyDown event
   */
  onKeyDown?: (e: KeyboardEvent) => any;
  /**
   * Render an UL tag a a container. Default true.
   */
  renderPanelContent?: boolean;
  /**
   * SEO improvements
   */
  renderAll?: boolean;
  /**
   * Renders component in expanded state
   */
  expanded?: boolean;
  /**
   * Content of the panel
   */
  children?: ReactNode;
}

export const Panel: FC<IPropTypes> = (props) => {
  return <BasePanel {...props}>{props.children}</BasePanel>;
};

export default React.memo(Panel);
