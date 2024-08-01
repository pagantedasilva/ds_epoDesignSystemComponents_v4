import { ReactNode } from 'react';
import { StandardEngine } from 'styletron-standard';

// Dummy and Smart shared props
export interface ISharedOwnProps {
  /**
   * Content of the toolbar
   */
  children?: ReactNode;
  /**
   * Defines the size of the component
   */
  size?: 'mini' | 'compact' | 'default' | 'large';
  /**
   * Defines the additional class names of the toolbar
   */
  className?: string;
}

/**
 * ---------------------------------
 * Smart Component types
 * ---------------------------------
 */
type ISharedExternalProps = {};
export type ISmartCustomProps = ISharedOwnProps;
export type ISmartProps = ISmartCustomProps & ISharedExternalProps;

export type ISmartState = ISmartOwnState & ISmartOwnStateToDummyProps;

// State to be defined and used only inside smart component (i.e., to calculate other internal states and/or dummy props)
interface ISmartOwnState {}

// Smart state to be passed to dummy through its props
interface ISmartOwnStateToDummyProps {}

/**
 * ---------------------------------
 *  Dummy Component types
 * ---------------------------------
 */
export type IDummyProps = ISharedOwnProps & ISmartOwnStateToDummyProps & IHandlers & ISharedExternalProps;

export interface IDummyOwnProps {
  // Props needed only by the dummy component
  engine?: StandardEngine;
}

/**
 * ---------------------------------
 * Types for event handlings
 * ---------------------------------
 */
export interface IHandlers {}
