import { CheckboxProps } from 'baseui/checkbox';
import { BaseCustomFormProps, BaseCustomProps } from '../../Utilities/types/SharedProps';

export declare const Size: {
  readonly mini: 'mini';
  readonly compact: 'compact';
  readonly default: 'default';
  readonly large: 'large';
};

/**
 * ---------------------------------
 * Dummy and Smart shared props
 * ----------------------------------
 */
// Custom props shared between smart and dummy
export interface ISharedOwnProps {
  innerLabels?: [string, string];
  /**
   * Defines the size of the component based on a list of presets
   */
  toggleSize?: keyof typeof Size;
}

// External libraries props shared between smart and dummy
type ISharedExternalProps = CheckboxProps;

type ISharedProps = ISharedOwnProps &
  BaseCustomProps &
  BaseCustomFormProps &
  Omit<React.ComponentProps<'input'>, 'value' | 'ref' | 'enterKeyHint'>;

/**
 * ---------------------------------
 * Smart Component types
 * ---------------------------------
 */
export type ISmartProps = Omit<ISmartCustomProps & ISharedExternalProps, 'enterKeyHint'>;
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
export interface IHandlers {}
