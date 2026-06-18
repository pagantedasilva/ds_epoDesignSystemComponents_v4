import { TimePickerProps as BaseTimePickerProps } from 'baseui/timepicker';
import { PopoverProps } from 'baseui/popover';
import React from 'react';
import { SelectProps } from 'baseui/select';

type ISharedExternalProps = Omit<Partial<BaseTimePickerProps>, 'format'> &
  Omit<React.HTMLAttributes<HTMLElement>, 'onChange'> &
  Pick<SelectProps, 'clearable' | 'noResultsMsg'>;

// Dummy and Smart shared props
export interface ISharedOwnProps {
  /**
   * Appends a timezone label to the selected value.
   * Example: 16:20 (CET)
   */
  timeZoneLabel?: string;
  /**
   * Maximum dropdown height.
   */
  maxDropdownHeight?: string;
  /**
   * Object for adding popover props.
   */
  popoverProps?: Partial<PopoverProps>;
}

type ISharedProps = ISharedOwnProps;

/**
 * ---------------------------------
 * Smart Component types
 * ---------------------------------
 */
export type ISmartProps = ISharedProps & ISharedExternalProps;

export type ISmartState = ISmartOwnStateToDummyProps;

// Smart state to be passed to dummy through its props
export interface ISmartOwnStateToDummyProps {}

/**
 * ---------------------------------
 *  Dummy Component types
 * ---------------------------------
 */
export type IDummyProps = IDummyOwnProps & ISharedProps & ISharedExternalProps;

export interface IDummyOwnProps {
  children?: React.ReactNode;
}

export type TimePickerProps = Omit<ISmartProps, 'css'>;
