import { TabsProps } from 'baseui/tabs-motion';
import React, { ReactNode } from 'react';
import { BaseCustomProps } from '../../Utilities/types/SharedProps';

export declare const TType: {
  select: 'select';
  search: 'search';
};

export declare const Size: {
  default: 'default';
  compact: 'compact';
  large: 'large';
  mini: 'mini';
};

export type Alignment = 'left' | 'center';

export type TSize = keyof typeof Size | (string & Record<never, never>);

export type TItem = {
  content?: ReactNode;
  value: string;
  title: ReactNode;
  allowed?: boolean;
  disabled?: boolean;
  size?: TSize;
  icon?: ReactNode;
};

interface ArrowsOverrides {
  /**
   * Override for the right arrow that appears if the last tab is out of view.
   */
  right?: ReactNode | ((props: React.HTMLAttributes<HTMLElement> & { activeKey?: React.Key }) => ReactNode);
  /**
   * Override for the left arrow that appears if the first tab is out of view.
   */
  left?: ReactNode | ((props: React.HTMLAttributes<HTMLElement> & { activeKey?: React.Key }) => ReactNode);
}

interface Internal {
  /**
   * Overrides for the tab overflow arrows.
   */
  arrowsOverrides?: ArrowsOverrides;
  /**
   * Props passed to the `div` wrapper around the tabs and arrows.
   */
  tabsWrapperProps?: React.DetailedHTMLProps<React.HTMLAttributes<HTMLDivElement>, HTMLDivElement>;
}

/**
 * ---------------------------------
 * Dummy and Smart shared props
 * ----------------------------------
 */
export interface ISharedOwnProps {
  /**
   * Tab content rendered as children. Use either `children` or `items`, not both.
   */
  children?: ReactNode;
  /**
   * List of tab items to render. Use either `children` or `items`, not both.
   */
  items?: TItem[];
  /**
   * Controls how tabs are distributed in the tab list (e.g. `"intrinsic"` or `"fixed"`).
   */
  fill?: string;
  /**
   * Shows left/right navigation arrows when tabs overflow the available width.
   */
  arrows?: boolean;
  /**
   * Index of the tab that is active on initial render. Defaults to `0`.
   */
  initTab?: number;
  /**
   * Moves the active tab indicator to the opposite side (top for horizontal, left for vertical).
   */
  reverse?: boolean;
  /**
   * Applies a heading background color to the tab list bar.
   */
  headerColor?: boolean;
  /**
   * Additional CSS class name applied to the component wrapper.
   */
  className?: string;
  /**
   * Shrinks the tab list to fit its content width instead of stretching to full width.
   */
  fitTabs?: boolean;
  /**
   * Hides the active-tab underline indicator when set to `true`.
   */
  noUnderline?: boolean;
  /**
   * Sets the size of the tab labels. Accepts `"default"`, `"compact"`, `"large"` or `"mini"`.
   */
  size?: TSize;
  /**
   * Determines how Tabs should be aligned. Works only with `items` prop.
   * @default 'center'
   */
  tabsAlignment?: Alignment;
  /**
   * Callback fired when the active tab changes. Receives the new active tab key.
   */
  onTabChange?: ({ activeKey }: { activeKey: React.Key }) => void;
  /**
   * Internal props for adjusting the component's look and behavior.
   * @note For internal use only.
   */
  __internal?: Internal;
}

export interface ITabsPropsLite extends Omit<TabsProps, 'children' | 'size'> {}

// External libraries props shared between smart and dummy
type ISharedExternalProps = ITabsPropsLite;

type ISharedProps = ISharedOwnProps & BaseCustomProps;

/**
 * ---------------------------------
 * Smart Component types
 * ---------------------------------
 */
export type ISmartProps = ISmartCustomProps & ISharedExternalProps;
export type ISmartCustomProps = ISmartOwnProps & ISharedProps;

// Children is required by baseui props, but dont need anymore.
export interface ISmartPropsLite extends Omit<ISmartProps, 'children'> {}

// Props to pass and be only used by smart component
export interface ISmartOwnProps {}

export type ISmartState = ISmartOwnState & ISmartOwnStateToDummyProps;

// State to be defined and used only inside smart component (i.e., to calculate other internal states and/or dummy props)
export interface ISmartOwnState {}

// Smart state to be passed to dummy through its props
export interface ISmartOwnStateToDummyProps {}

/**
 * ---------------------------------
 *  Dummy Component types
 * ---------------------------------
 */
export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & ISharedExternalProps & IHandlers;

export interface IDummyOwnProps {}

/**
 * ---------------------------------
 * Types for event handlings
 * ---------------------------------
 */
export interface IHandlers {}
