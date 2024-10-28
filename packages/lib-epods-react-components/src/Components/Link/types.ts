import { StandardEngine, StyleObject, Styletron } from 'styletron-react';
import React, { ReactNode } from 'react';
import { BaseCustomProps } from '../../Utilities/types/SharedProps';

export type TSize = 'default' | 'compact' | 'mini' | string;
export interface ISharedOwnProps {
  //collapsed?: boolean;
  /**
   * Renders component in disabled state
   */
  disabled?: boolean;
  /**
   * An icon rendered at the start of the input
   */
  iconBefore?: React.ReactNode;
  /**
   * An icon rendered at the end of the input
   */
  iconAfter?: React.ReactNode;
  /**
   * Text within the link
   */
  children?: React.ReactNode;
  /**
   * Sizes of the link
   */
  size?: TSize;
  /**
   * Add copatibility with reacct-router. as property not working as spected
   */
  to?: string;
  /**
   * Add custom styles to the icon if it is defined with iconBefore or iconAfter
   */
  iconStyles?: StyleObject;
}

type ISharedExternalProps = {}; // External libraries props shared between smart and dummy
type ISharedProps = ISharedOwnProps & BaseCustomProps & Omit<React.ComponentProps<'a'>, 'ref'>; //ISharedExternalProps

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
export interface IHandlers {
  // onChangeHandler: SelectProps['onChange'];
}
