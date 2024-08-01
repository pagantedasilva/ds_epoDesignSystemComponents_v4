import React from 'react';
import { BaseCustomProps } from '../../Utilities/types/SharedProps';

export declare const TSize: {
  small: 'small';
  medium: 'medium';
  large: 'large';
};

export declare const TTheme: {
  default: 'default';
  warning: 'warning';
  success: 'success';
  error: 'error';
  inherit: 'inherit';
};

/**
 * ---------------------------------
 * Dummy and Smart shared props
 * ----------------------------------
 */
export interface ISharedOwnProps {
  /**
   * Size attribute.
   */
  size?: keyof typeof TSize;
  /**
   * Theme attribute.
   */
  theme?: keyof typeof TTheme;
  customSize?: string;
  customWidth?: string;
  customTrackColor?: string;
  customActiveColor?: string;
  /**
   * Show/hide loading label text.
   */
  loadingText?: boolean;
}

export type ISharedExternalProps = {}; // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps & BaseCustomProps & React.ComponentPropsWithRef<'span'>;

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
