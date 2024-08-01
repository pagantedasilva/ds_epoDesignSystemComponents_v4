import { FormControlProps } from 'baseui/form-control';
import { BaseCustomProps } from '../../Utilities/types/SharedProps';

export declare const SIZE: {
  readonly default: 'default';
  readonly large: 'large';
  readonly compact: 'compact';
  readonly mini: 'mini';
};

/**
 * ---------------------------------
 * Dummy and Smart shared props
 * ----------------------------------
 */
export interface ISharedOwnProps {
  required?: boolean;
  'label-props'?: any;
  'caption-props'?: any;
  /**
   * Defines the size of the component
   */
  size?: keyof typeof SIZE;
  /**
   * Enables the warning text color
   */
  warning?: boolean;
  /**
   * Caption will show as an overlay
   */
  isCaptionOverlay?: boolean;
  /**
   * Caption max width
   */
  overlayCaptionMaxWidth?: string;
  /**
   * Caption min width
   */
  overlayCaptionMinWidth?: string;
}

// External libraries props shared between smart and dummy
type ISharedExternalProps = FormControlProps;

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
