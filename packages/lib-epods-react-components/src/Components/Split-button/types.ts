import React from 'react';
import { ButtonProps } from '../Button';
import { DropdownButtonProps } from '../Dropdown-button';
import { TItem } from '../Dropdown-button/types';

export declare const THEME: {
  readonly primary: 'primary';
  readonly secondary: 'secondary';
  readonly tertiary: 'tertiary';
  readonly toggle: 'toggle';
  readonly 'tertiary-phantom': 'tertiary-phantom';
  readonly 'toggle-phantom': 'toggle-phantom';
};
export declare const LABELED_BY: {
  readonly icon: 'icon';
  readonly label: 'label';
  readonly 'icon-label': 'icon-label';
};
export declare const SIZE: {
  readonly default: 'default';
  readonly large: 'large';
  readonly compact: 'compact';
  readonly mini: 'mini';
};

/**
 *
 * Smart Component types
 *
 */
// Props to pass and be only used by smart component
export interface ISmartOwnProps {}

// State to be defined and used only inside smart component
// (i.e., to calculate other internal states and/or dummy props)
export interface ISmartOwnState {}

// Smart state to be passed to dummy through its props
export interface ISmartOwnStateToDummyProps {}

export type ISmartProps = ISmartOwnProps;
export type ISmartState = ISmartOwnState & ISmartOwnStateToDummyProps;

/**
 *
 * Dummy Component types
 *
 */
// Props needed only by the dummy component
export interface IDummyOwnProps {
  /**
   * Sets the class property to the root element of the component
   */
  className?: string;
  /**
   * Defines the theme of the component
   */
  theme?: keyof typeof THEME;
  /**
   * Defines the size of the component
   */
  size?: keyof typeof SIZE;
  /**
   * Defines how the label will be displayed
   * icon -> only an icon
   * label -> only a label
   * icon-label -> both icon & label
   */
  labeledBy?: keyof typeof LABELED_BY;
  /**
   * If true label will update with
   * the label of the selected option
   */
  labelFromOptions?: boolean;
  /**
   * Action button (left) will act as a toggle if true
   */
  toggleActionButton?: boolean;
  /**
   * Label of the SplitButton
   */
  label?: string;
  /**
   * Icon to be displayed on the action button (left)
   */
  icon?: React.ReactNode;
  /**
   * If true sets SplitButton to disabled
   */
  disabled?: boolean;
  /**
   * List of options on the DropdownButton
   */
  items: TItem[];
  /**
   * If true, selected option will not
   * be displayed on the DropdownButton
   */
  hideSelected?: boolean;
  /**
   * Props to be passed to the action button (left)
   */
  actionButtonProps?: ButtonProps;
  /**
   * Props to be passed to the DropdownButton (right)
   */
  optionsButtonProps?: DropdownButtonProps;
  /**
   * Prevents the click event from bubbling up the component tree when set to true
   */
  stopPropagation?: boolean;
}

/**
 *
 * Types for event handlings
 *
 */
export interface IHandlers {
  onItemSelect?: (item: any) => void;
  onClickActionButton?: (
    selected: boolean,
    actionButton: TItem,
    event: React.SyntheticEvent<HTMLButtonElement, Event>
  ) => void;
}

export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & IHandlers;
