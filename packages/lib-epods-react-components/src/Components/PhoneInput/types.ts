import { PhoneInputProps } from 'baseui/phone-input';
import { BaseCustomFormProps, BaseCustomProps } from '../../Utilities/types/SharedProps';
import React from 'react';

// Dummy and Smart shared props
export interface ISharedOwnProps {
  /**
   * An icon rendered at the start of the input
   */
  iconBefore?: string;
  /**
   * An icon rendered at the end of the input
   */
  iconAfter?: string;
  /**
   * Renders component in readonly state
   */
  readOnly?: boolean;
  /**
   * Sets the className property
   */
  className?: string;
  /**
   * Sets the tabindex attribute
   */
  tabIndex?: number;
  /**
   * Warning
   */
  warning?: boolean;
  /**
   * Sets input size
   * @default 'default'
   */
  size?: 'mini' | 'compact' | 'default' | 'large';
  /**
   * Displays the flag of the country
   */
  withFlag?: boolean;
}

// External libraries props shared between smart and dummy
type ISharedExternalProps = PhoneInputProps;

type ISharedProps = ISharedOwnProps &
  BaseCustomProps &
  BaseCustomFormProps &
  Omit<React.ComponentProps<'input'>, 'size' | 'inputMode' | 'error' | 'positive' | 'ref' | 'enterkeyHint'>; //ISharedExternalProps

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
export interface ISmartOwnState {}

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

export interface IOvveridesProps {
  props: IDummyProps;
  css: any;
  mountNodeRef: React.RefObject<any>;
  combinedRef: React.RefObject<any>;
  dataProps: any;
  dataAria: any;
  noDataAriaProps: any;
  IOverrides: any;
  flagOverrides: any;
}
