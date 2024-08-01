import React, { Component, ReactNode } from 'react';
import { ISmartProps, ISmartState } from './types';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';

type PropsType = ISmartProps & withPermissionsProps;
/**
 * Tabs are a navigational element that allows users to easily move between groups of related content.
 */
export class DocTabs extends Component<IPropTypes, ISmartState> {
  static defaultProps = {
    orientation: 'horizontal',
    fill: 'fixed',
  };
  render() {
    return <></>;
  }
}

interface IPropTypes {
  /**
   * An array of Tab components.
   */
  children: ReactNode;
  /**
   * The orientation of the tab component.
   */
  orientation: 'vertical' | 'horizontal';
  /**
   * Disable all non-active tabs.
   */
  disabled?: boolean;
  /**
   * Sets the tab to active
   */
  active?: boolean;
  /**
   * Unique key for the tab. Defaults to the child index.
   */
  key?: React.Key;
  /**
   * onClick handler for the Tab element
   */
  onClick?: (e: Event) => any;
  /**
   * onKeyDown handler for the Tab element
   */
  onKeyDown?: (e: Event) => any;
  /**
   * onSelect handler for the Tab element
   */
  onSelect?: () => any;
  /**
   * The content of the Tab.
   */
  title?: React.ReactNode;
  /**
   * The id of the Tab.
   */
  id?: string;
}

export default DocTabs;
