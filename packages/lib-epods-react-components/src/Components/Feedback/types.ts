import { ToastProps } from 'baseui/toast';
import { BaseCustomProps } from '../../Utilities/types/SharedProps';

export interface KIND {
  info: 'info';
  positive: 'positive';
  warning: 'warning';
  negative: 'negative';
}

/**
 * ---------------------------------
 * Dummy and Smart shared props
 * ----------------------------------
 */
export interface ISharedOwnProps {
  /**
   * Feedback notification content.
   */
  text: any;
  /**
   * Feedback notification title (bold text).
   */
  title?: string;
  /**
   * Link configuration object.
   */
  link?: {
    text: string;
    url?: string;
    action?: (e?: any) => void;
  };
  linkOnFooter?: boolean;
  /**
   * Shows the feedback title into a tooltip
   */
  displayTitleOnTooltip?: boolean;
  noEllipsis?: boolean;
  multiline?: boolean;
  displayBlock?: boolean;
  hideIcon?: boolean;
  /**
   * A ref to access to the close button element.
   */
  ref?: any;

  theme?: KIND[keyof KIND];

  phantom?: boolean;
  /**
   * Disable tooltip of clear input
   */
  disableClearTooltip?: boolean;
}

// External libraries props shared between smart and dummy
type ISharedExternalProps = ToastProps;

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
