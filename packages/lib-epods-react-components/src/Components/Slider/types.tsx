import { SliderProps } from 'baseui/slider';
import { BaseCustomFormProps, BaseCustomProps } from '../../Utilities/types/SharedProps';
import React from 'react';

export declare const KIND: {
  default: 'default';
  circle: 'circle';
};

/**
 * ---------------------------------
 * Dummy and Smart shared props
 * ---------------------------------
 */
export interface ISharedOwnProps {
  /**
   * Defines the kind of thumb on the slider.
   */
  kind?: keyof typeof KIND;
}

// External libraries props shared between smart and dummy
type ISharedExternalProps = SliderProps;

type ISharedProps = ISharedOwnProps &
  BaseCustomProps &
  BaseCustomFormProps &
  Omit<React.ComponentProps<'input'>, 'value' | 'onChange' | 'ref'>;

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
 * Dummy Component types
 * ----------------------------------
 */
export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & ISharedExternalProps & IHandlers;

// Props needed only by the dummy component
export interface IDummyOwnProps {}

/**
 * ---------------------------------
 * Types for event handlings
 * ----------------------------------
 */
export interface IHandlers {}
