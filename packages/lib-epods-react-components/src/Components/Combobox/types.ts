import { ComboboxProps } from 'baseui/combobox';
import React from 'react';
import { BaseCustomFormProps } from '../../Utilities/types/SharedProps';
import { ComboboxOverrides } from 'baseui/combobox/types';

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

// Dummy and Smart shared props
export interface ISharedOwnProps {
  /**
   * Defines if the control is not editable.
   */
  readOnly?: boolean;

  /**
   * Label used for the listbox/popup with options.
   */
  listBoxLabel?: string;

  /**
   * Used to render a custom node besides the default.
   */
  mapOptionToNode?: React.ComponentType<{
    isSelected: boolean;
    option: Option;
  }>;

  /**
   * Options are often fetched from a remote server, provides a simple way to
   * map whatever value the client gets into a visible string in the list item.
   */
  mapOptionToString: (a: Option) => string;

  /**
   * A ref to access the inner Input component.
   */
  inputRef?: React.RefObject<HTMLElement>;

  /**
   * Called when the input loses focus.
   */
  onBlur?: (a: React.ChangeEvent<HTMLInputElement>) => unknown;

  /**
   * Called when the input value changes or an option is selected.
   * If the user selects a suggested option, that option will be provided as the second parameter.
   * Otherwise, the second parameter will be null.
   */
  onChange: (b: string, a: Option | null) => unknown;

  /**
   * Called when the input enters focus.
   */
  onFocus?: (a: React.ChangeEvent<HTMLInputElement>) => unknown;

  /**
   * Called when no option is selected, and the enter key is pressed.
   * The argument to this function is another function to close the listbox if needed.
   */
  onSubmit?: (a: { closeListbox: () => void; value: string }) => unknown;

  /**
   * Data to populate list items in the dropdown menu.
   */
  options: Option[];

  /**
   * Custom overrides for the Combobox component.
   */
  overrides?: ComboboxOverrides;

  /**
  * Object for adding properties to the popover
  */
  PopoverProps?: object;

  /**
   * Object for adding properties to the popover body props
   */
  PopoverBodyProps?: object;

  /**
   * Add or override styles in the ListBox
   */
  ListBoxStyle?: object;

  /**
   * Add or override styles in the ListItem
   */
  ListItemStyle?: object;

  /**
   * Add or override styles in the ListBox
   */
  InputContainerStyle?: object;

  /**
   * Configures the height of input and list item elements.
   */
  size?: keyof typeof SIZE;

  /**
   * Initial text provided to the input element.
   */
  value: string;
  
  /**
   * Automatically selects on focus the existing content and prepares the field for replacement with the next key press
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
