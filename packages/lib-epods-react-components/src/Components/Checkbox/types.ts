import { CheckboxProps } from 'baseui/checkbox';
import { BaseCustomFormProps, BaseCustomProps } from '../../Utilities/types/SharedProps';
import { ReactNode } from 'react';

/**
 * ---------------------------------
 * Dummy and Smart shared props
 * ----------------------------------
 */
// Custom props shared between smart and dummy

export declare const Size: {
  readonly default: 'default';
  readonly compact: 'compact';
  readonly mini: 'mini';
  readonly large: 'large';
};

/**
 * It can be a generic string, since as a requirement we must be able to set the font size (e.g. 20px)
 */
export type TSize = keyof typeof Size | (string & Record<never, never>);

export declare const TTextDisplayMode: {
  readonly truncated: 'truncated';
  readonly wrapped: 'wrapped';
};

export interface ISharedOwnProps {
  /**
   * Defines custom icon to replace the check box
   */
  checkmarkIcon?: string;
  /**
   * Defines the custom icon colour to replace the check box when checked
   */
  checkmarkIconActive?: string;
  /**
   * A description below the label
   */
  description?: ReactNode;
  /**
   * Sizes of the checkbox label
   */
  size?: TSize;
  /**
   * Sizes of the checkbox
   */
  checkboxSize?: 'large' | 'default' | 'compact' | 'mini' | (string & Record<never, never>);
  /**
   * Controls how the text is displayed: either truncated or wrapped into multiple lines
   */
  textDisplayMode?: keyof typeof TTextDisplayMode;
  /**
   * Renders the checkbox in a warning state
   */
  warning?: boolean;
  /**
   * Display the checkbox as a item list
   */
  isListItem?: boolean;
  /**
   * Injects CSS classes to the label HTML item
   */
  labelClassName?: string;
}

// External libraries props shared between smart and dummy
export type ISharedExternalProps = Omit<CheckboxProps, 'size'>;

export type ISharedProps = ISharedOwnProps &
  BaseCustomProps &
  BaseCustomFormProps &
  Omit<React.ComponentProps<'input'>, 'value' | 'ref' | 'enterkeyHint' | 'size'>;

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
export interface IHandlers {}
