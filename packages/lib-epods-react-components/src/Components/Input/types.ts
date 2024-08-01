import { InputProps } from 'baseui/input';
import { BaseCustomFormProps, BaseCustomProps } from '../../Utilities/types/SharedProps';
import { TETHER_PLACEMENT } from '../Tooltip/types';

export declare const SIZE: {
  readonly default: 'default';
  readonly large: 'large';
  readonly compact: 'compact';
  readonly mini: 'mini';
};

export declare const AS_TITLE: {
  readonly h1: 'h1';
  readonly h2: 'h2';
  readonly h3: 'h3';
  readonly h4: 'h4';
  readonly h5: 'h5';
};
// Dummy and Smart shared props
export interface ISharedOwnProps {
  /**
   * An icon rendered at the start of the input
   */
  iconBefore?: string;
  /**
   * An icon rendered at the end of the input
   */
  iconAfter?: string;
  /**
   * Renders component in readonly state
   */
  readOnly?: boolean;
  /**
   * Sets the className property
   */
  className?: string;
  /**
   * Sets the tabindex attribute
   */
  tabIndex?: number;
  /**
   * Sets the theme as warning (the rest: positive and error are comming from baseWeb props)
   */
  warning?: boolean;
  /**
   * Defines the size of the component
   */
  size?: keyof typeof SIZE;
  /**
   * Set the phantom input kind
   */
  phantom?: boolean;
  /**
   * Render as a title (only when used with phantom input kind)
   */
  asTitle?: keyof typeof AS_TITLE;
  /**
   * Tooltip placement for the clear button
   */
  clearTooltipPlacement?: TETHER_PLACEMENT[keyof TETHER_PLACEMENT];
  /**
   * Callback function that will be executed when a "clear" action occurs
   */
  onClearClick?: (e: any) => void;
  /**
   * Disable focusRing - Necessary when input focus is used in complex components
   */
  disableFocusRing?: boolean;
  /**
   * Disable tooltip of clear input
   */
  disableClearTooltip?: boolean;
}

// External libraries props shared between smart and dummy
type ISharedExternalProps = InputProps;

type ISharedProps = ISharedOwnProps &
  BaseCustomProps &
  BaseCustomFormProps &
  Omit<React.ComponentProps<'input'>, 'size' | 'inputMode' | 'error' | 'positive' | 'ref' | 'enterkeyHint'>; //ISharedExternalProps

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
