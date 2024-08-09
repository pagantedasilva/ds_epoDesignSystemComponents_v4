import { TabsProps } from 'baseui/tabs-motion';
import { ReactNode } from 'react';
import { BaseCustomProps } from '../../Utilities/types/SharedProps';

export const TYPE = {
  select: 'select',
  search: 'search',
};

export const SIZE = {
  default: 'default',
  compact: 'compact',
  large: 'large',
};

export type TSize = 'large' | 'default' | 'compact' | 'mini' | string | undefined;

export type TItem = {
  content?: ReactNode;
  value: string;
  title: ReactNode;
  allowed?: boolean;
  disabled?: boolean;
  size?: TSize;
  icon?: ReactNode;
};

/**
 * ---------------------------------
 * Dummy and Smart shared props
 * ----------------------------------
 */
export interface ISharedOwnProps {
  children?: ReactNode;
  items?: TItem[];
  fill?: string;
  arrows?: boolean;
  initTab?: number;
  reverse?: boolean;
  headerColor?: boolean;
  className?: string;
  fitTabs?: boolean;
  noUnderline?: boolean;
  size?: TSize;
  onTabChange?: ({ activeKey }: { activeKey: React.Key }) => any;
  chips?: boolean;
}

export interface ITabsPropsLite extends Omit<Omit<TabsProps, 'children'>, 'size'> {}

// External libraries props shared between smart and dummy
type ISharedExternalProps = ITabsPropsLite;

//type ISharedProps = ISharedOwnProps & ISharedExternalProps;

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
export interface IHandlers {
  // onChangeHandler: SelectProps['onChange'];
}
