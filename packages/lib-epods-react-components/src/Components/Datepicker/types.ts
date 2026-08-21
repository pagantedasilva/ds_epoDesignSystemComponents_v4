import { DatepickerProps, ORIENTATION } from 'baseui/datepicker';
import { BaseCustomFormProps } from '../../Utilities/types/SharedProps';

/**
 * ---------------------------------
 * Dummy and Smart shared props
 * ---------------------------------
 */
export interface ISharedOwnProps {
  required?: boolean;
  /**
   * Renders component in warning state
   */
  warning?: boolean;
  /**
   * Renders component in readonly state
   */
  readOnly?: boolean;
  /**
   * Renders selected dates as a hidden password
   */
  password?: boolean;
  /**
   * Disable tooltip of clear input
   */
  disableClearTooltip?: boolean;
  /*
   * Sets the orientation of the calendar when multiple months are displayed
   */
  orientation?: (typeof ORIENTATION)[keyof typeof ORIENTATION];
  /**
   * Makes the icon clickable to trigger date picker opening
   * @default false
   */
  clickableIcon?: boolean;
  /**
   * Controls whether the calendar opens when the input receives focus
   * @default true
   */
  openOnFocus?: boolean;

  icon?: string; // TO BE CHANGED BY CORPORATE DATEPICKER
  iconPosition?: string; // TO BE CHANGED BY CORPORATE DATEPICKER
  range?: boolean; // TO BE CHANGED BY CORPORATE DATEPICKER

  placeholder?: string; // TO DEFINE THE INPUT PLACEHODLER
}

// External libraries props shared between smart and dummy
type ISharedExternalProps = DatepickerProps;

type ISharedProps = ISharedOwnProps & BaseCustomFormProps;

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

export interface IDummyOwnProps {
  badge?: boolean;
}

/**
 * ---------------------------------
 * Types for event handlings
 * ---------------------------------
 */
export interface IHandlers {}
