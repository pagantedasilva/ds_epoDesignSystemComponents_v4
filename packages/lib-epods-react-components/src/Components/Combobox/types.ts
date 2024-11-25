import { ComboboxProps } from 'baseui/combobox';
import { BaseCustomFormProps } from '../../Utilities/types/SharedProps';

export const SIZE = {
  mini: 'mini',
  compact: 'compact',
  default: 'default',
  large: 'large',
};

export type Option = {
  id: string;
  label: string;
};

export type Value = ReadonlyArray<Option>;

export interface ISharedOwnProps {
  /**
   * If true, disables the input field and prevents the dropdown list from opening
   */
  disabled?: boolean;

  /**
   * If true, sets the input field's style to indicate an error
   */
  error?: boolean;

  /**
   * If true, sets the input field's style to indicate a positive or success
   */
  positive?: boolean;

  /**
   * If true, makes the input field uneditable.
   */
  readOnly?: boolean;

  /**
   * Additional properties to pass to the popover that contains the dropdown.
   */
  PopoverProps?: object;

  /**
   * Additional properties to pass to the popover body, which wraps the dropdown content.
   */
  PopoverBodyProps?: object;

  /**
   * Style overrides for the dropdown list container.
   */
  ListBoxStyle?: object;

  /**
   * Style overrides for each item in the dropdown list.
   */
  ListItemStyle?: object;

  /**
   * Style overrides for the input field container.
   */
  InputContainerStyle?: object;

  /**
   * Specifies the height (and optionally width) of input and list items.
   */
  size?: keyof typeof SIZE;

  /**
   * Automatically selects all input text on focus, making it easier to replace.
   */
  autoSelectOnFocus?: boolean;
}

type ISharedExternalProps = ComboboxProps; // External libraries props shared between smart and dummy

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
