import { ReactNode } from 'react';

// Dummy and Smart shared props
export interface ISharedOwnProps {
  /**
   * Defines id of the header component
   */
  //id?: string;
  /**
   * Defines the icon as ReactNode
   */
  //icon?: ReactNode;
  /**
   * Defines the src of the image
   */
  logo?: string;
  /**
   * Defines the menu className
   */
  //iconClass?: string;
  /**
   * Defines the brand name as string
   */
  appName?: ReactNode;
  /**
   * Defines the header actions
   */
  headerActions?: any[];
  /**
   * Defines the menu as ReactNode
   */
  globalMenu?: ReactNode | boolean;
  /**
   * Defines the onClick event for menu
   */
  onClickGlobalMenu?: (event: MouseEvent) => void;
  /**
   * Defines the menu as ReactNode
   */
  //menuClass?: string;
  /**
   * Defines the left side of the (e.g. navigation)
   */
  leftSide?: ReactNode;
  /**
   * Defines the right side of the (e.g. search, action bar, alerts, user profile)
   */
  rightSide?: ReactNode;
  /**
   * Defines the zIndex of the header (e.g. drawer use case)
   */
  zIndex?: number;
  /**
   * Defines the background color of the header
   */
  backgroundColor?: string;
  /**
   * Children of the component
   */
  //children?: ReactNode;
  /**
   * Defines the additional class namea of the header
   */
  className?: string;
  /**
   *
   */
  size?: 'default' | 'compact';
}

/**
 * ---------------------------------
 * Smart Component types
 * ---------------------------------
 */
type ISharedExternalProps = Omit<React.ComponentProps<'header'>, 'ref'>;

// Props to pass and be only used by smart component
export type ISmartProps = ISmartCustomProps & ISharedExternalProps;
export type ISmartCustomProps = ISharedOwnProps;

export type ISmartState = ISmartOwnState & ISmartOwnStateToDummyProps;

// State to be defined and used only inside smart component (i.e., to calculate other internal states and/or dummy props)
interface ISmartOwnState {}

// Smart state to be passed to dummy through its props
interface ISmartOwnStateToDummyProps {}

/**
 * ---------------------------------
 *  Dummy Component types
 * ---------------------------------
 */
export type IDummyProps = ISharedOwnProps & ISmartOwnStateToDummyProps & IHandlers & ISharedExternalProps;

// interface IDummyOwnProps = {}

/**
 * ---------------------------------
 * Types for event handlings
 * ---------------------------------
 */
export interface IHandlers {
  // onChangeHandler: SelectProps['onChange'];
}
