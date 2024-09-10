import { ProgressBarProps } from 'baseui/progress-bar';
import { BaseCustomProps } from '../../Utilities/types/SharedProps';
import React from 'react';

export declare const TSize: {
  small: 'small';
  large: 'large';
};

// // Dummy and Smart shared props
export interface ISharedOwnProps {
  /**
   * Defines the colour of the progress bar
   */
  barcolor?: string;
  /**
   * Allows to display a custom label
   */
  getProgressLabel?: (value: number, maxValue: number, minValue: number) => React.ReactNode;
  /**
   * Shows an infinite progress bar
   */
  infinite?: boolean;
  /**
   * Shows the progress bar label
   */
  showLabel?: boolean;
  /**
   * Defines how many steps the progress bar has
   */
  steps?: number;
  /**
   * Sets a custom completion value
   */
  successValue?: number;
  /** Maximum possible value. */
  maxValue?: number;
  /** Minimum possible value. */
  minValue?: number;
  /**
   * Renders component in provided size.
   */
  size?: keyof typeof TSize;
  /**
   * Defines if the label is outside when the progress bar is on large mode.
   */
  outsideLabel?: boolean;
}

// External libraries props shared between smart and dummy
/*
 * These properties have been omitted because in the baseweb library since version 13
 * they have been set as required and to avoid compatibility problems between DS v3 and v4
 * they will be left as optional and a default value will be passed in the view.tsx file.
 */
type ISharedExternalProps = Omit<
  ProgressBarProps,
  'getProgressLabel' | 'infinite' | 'showLabel' | 'steps' | 'successValue' | 'maxValue' | 'minValue' | 'size'
>;

type ISharedProps = ISharedOwnProps & BaseCustomProps;

/**
 * ---------------------------------
 * Smart Component types
 * ---------------------------------
 */
export type ISmartProps = ISmartCustomProps & ISharedExternalProps;
export type ISmartCustomProps = ISmartOwnProps & ISharedProps;

// Props to pass and be only used by smart component
interface ISmartOwnProps {}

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
