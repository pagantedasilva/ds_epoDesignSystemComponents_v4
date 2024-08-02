import { CheckboxProps } from 'baseui/checkbox';
import { BaseCustomFormProps, BaseCustomProps } from '../../Utilities/types/SharedProps';
import { ReactNode } from 'react';

/**
 * ---------------------------------
 * Dummy and Smart shared props
 * ----------------------------------
 */
// Custom props shared between smart and dummy
export type TSize = 'large' | 'default' | 'compact' | 'mini';

export type TTextDisplayMode = 'truncated' | 'wrapped';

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
  size?: 'large' | 'default' | 'compact' | 'mini' | string;
  /**
   * Sizes of the checkbox
   */
  checkboxSize?: 'large' | 'default' | 'compact' | 'mini' | string;
  /**
   * Controls how the text is displayed: either truncated or wrapped into multiple lines
   */
  textDisplayMode?: TTextDisplayMode;
  isListItem?: boolean;
}

// External libraries props shared between smart and dummy
export type ISharedExternalProps = Omit<CheckboxProps, 'size'>;

export type ISharedProps = ISharedOwnProps &
  BaseCustomProps &
  BaseCustomFormProps &
  Omit<Omit<Omit<Omit<React.ComponentProps<'input'>, 'value'>, 'ref'>, 'enterkeyHint'>, 'size'>;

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
export interface IHandlers {
  // onChangeHandler: SelectProps['onChange'];
}
