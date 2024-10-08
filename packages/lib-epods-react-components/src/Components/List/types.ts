import { MenuProps } from 'baseui/menu';
import React from 'react';
import { TETHER_PLACEMENT } from '../Popover';
import { StandardEngine } from 'styletron-standard';

export type TItem = {
  id?: number | string;
  label?: React.ReactNode | string;
  disabled?: boolean;
  icon?: React.ReactNode | string | boolean;
  colorIcon?: string;
  checked?: boolean;
  custom?: any; // forced to any
  subList?: any;
  subItemContent?: any;
  subItemPosition?: TETHER_PLACEMENT[keyof TETHER_PLACEMENT];
  subListItemContent?: any;
  subListItemPosition?: TETHER_PLACEMENT[keyof TETHER_PLACEMENT];
  onClick?: (e: any) => any;
  selected?: boolean;
  visited?: boolean;
  size?: 'mini' | 'compact' | 'default' | 'large';
  tooltip?: React.ReactNode | string;
  isHighlighted?: boolean;
  after?: React.ReactNode;
  /**
   * Sets the className property for the List item
   */
  className?: object;
  noEllipsis?: boolean;
  separator?: boolean;
};

export type ItemT = TItem;
export type ArrayItemsT = ItemT[];
export type GroupedItemsT = {
  __ungrouped: ArrayItemsT;
  [key: string]: ArrayItemsT;
};
export type ItemsT = ArrayItemsT | GroupedItemsT;

/**
 *
 *  Dummy and Smart shared props
 *
 */
// Custom props shared between smart and dummy
export interface ISharedOwnProps {
  /**
   * Defines the variant of the component
   */
  theme?: 'primary' | 'secondary' | 'tertiary' | 'toggle';
  items?: ItemsT;
  onItemSelect?: (item: any) => void;
  styleListContainer?: object;
  multiselect?: boolean;
  disabled?: boolean;
  hideFocusRing?: boolean;
  isCustom?: boolean;
  onClickOutside?: (event: MouseEvent) => void;
  onCloseList?: () => void;
  customItem?: (item: any) => React.ReactNode;
  size?: 'mini' | 'compact' | 'default' | 'large';
  /**
   * a11y - manage the navigation with keys
   */
  tabIndex?: string | number;
}

// External libraries props shared between smart and dummy
type ISharedExternalProps = MenuProps;
type ISharedProps = ISharedOwnProps & ISharedExternalProps;

/**
 *
 * Smart Component types
 *
 */

// Props to pass and be only used by smart component
export interface ISmartOwnProps {}

// State to be defined and used only inside smart component
// (i.e., to calculate other internal states and/or dummy props)
export interface ISmartOwnState {}

// Smart state to be passed to dummy through its props
export interface ISmartOwnStateToDummyProps {}

export type ISmartProps = ISmartOwnProps & ISharedProps;
export type ISmartState = ISmartOwnState & ISmartOwnStateToDummyProps;

/**
 *
 * Dummy Component types
 *
 */
// Props needed only by the dummy component
export interface IDummyOwnProps {
  engine?: StandardEngine;
  theme?: string;
}

/**
 *
 * Types for event handlings
 *
 */
export interface IHandlers {
  onItemSelect?: (item: TItem) => void;
}

export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & IHandlers;
