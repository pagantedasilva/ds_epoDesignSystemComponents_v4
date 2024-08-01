import { BaseCustomProps } from '../../Utilities/types/SharedProps';
import { SkeletonOverrides } from 'baseui/skeleton/types';

/**
 * ---------------------------------
 * Dummy and Smart shared props
 * ----------------------------------
 */
export interface ISharedOwnProps {
  /**
   * Lets you choose whether the skeleton has an animation
   */
  animation?: boolean;
  /**
   * Defines the height of the skeleton root
   */
  height?: string;
  /**
   * Defines the number of sub elements in the skeleton root
   */
  rows?: number;
  /**
   * Defines the width of the skeleton root
   */
  width?: string;
  /**
   * borderRadius
   */
  borderRadius?: string;
  /**
   * rowHeight
   */
  rowHeight?: string;
  /**
   *
   */
  overrides?: SkeletonOverrides;
}

// External libraries props shared between smart and dummy
type ISharedExternalProps = {};

type ISharedProps = ISharedOwnProps & BaseCustomProps;

/**
 * ---------------------------------
 * Smart Component types
 * ---------------------------------
 */
export type ISmartProps = ISmartCustomProps & ISharedExternalProps;
export type ISmartCustomProps = ISmartOwnProps & ISharedProps;

// Props to pass and be only used by smart component
export interface ISmartOwnProps {}

export type ISmartState = ISmartOwnState & ISmartOwnStateToDummyProps;

// State to be defined and used only inside smart component (i.e., to calculate other internal states and/or dummy props)
interface ISmartOwnState {}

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
