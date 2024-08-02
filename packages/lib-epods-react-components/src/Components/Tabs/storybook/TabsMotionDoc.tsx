import React, { FC, ReactNode } from 'react';
import { Tabs as BaseTabs } from '../index';
import { ISmartCustomProps, TSize } from '../types';

export interface IPropTypes extends ISmartCustomProps {
  /**
   * Key of the the tab to be selected
   */
  activeKey?: string;
  /**
   * Tab elements within the tabs container
   */
  children?: ReactNode;
  /**
   * Renders component in disabled state
   */
  disabled?: boolean;
  /**
   * If true, the tabs will use the available width
   */
  fill?: 'fixed' | 'intrinsic';
  /**
   * Triggers when there is a tab change
   */
  onTabChange?: (params: { activeKey: React.Key }) => void;
  /**
   * DEPRECATED, replaced by onTabChange
   */
  onChange?: (params: { activeKey: React.Key }) => void;
  /**
   * The orientation of the tab component
   */
  orientation?: 'vertical' | 'horizontal';
  /**
   * Renders all tab content for SEO purposes regardless of tab active state
   */
  renderAll?: boolean;
  /**
   * Add class attribute to the component
   */
  className?: string;
  /*
   * Tab elements within the tabs container
   */
  items?: { content?: string; value: string; title: string; allowed?: boolean; icon?: ReactNode }[];
  /**
   * Shows arrows to move throught the tabs
   */
  arrows?: boolean;
  /**
   * Set the default selected tab
   */
  initTab?: number;
  /**
   * Toggles the position of the tabs and content
   */
  reverse?: boolean;
  /**
   * Sets a background for the tabs
   */
  headerColor?: boolean;
  /**
   * Sets the tab active onFocus
   */
  activateOnFocus?: boolean;
  /**
   * Sets the size of tabs
   */
  size?: TSize;
}

export const Tabs: FC<IPropTypes> = (props) => {
  return <BaseTabs {...props} />;
};

export default React.memo(Tabs);
