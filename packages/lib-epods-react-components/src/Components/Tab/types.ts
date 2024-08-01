import { TabProps } from 'baseui/tabs-motion';
import { StandardEngine } from 'styletron-standard';

export interface ISmartState {}

//Dummy and Smart shared props
export interface ISharedOwnProps {
  fill?: string;
}

export type ISharedExternalProps = TabProps; // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps & ISharedExternalProps;

// // Smart Component types
export type ISmartProps = ISmartOwnProps & ISharedProps;

// Children is required by baseui props, but dont need anymore.
export interface ISmartPropsLite extends Omit<ISmartProps, 'children'> {}

export interface ISmartOwnProps {
  // Props to pass and be only used by smart component
  children?: any;
}

export interface ISmartOwnStateToDummyProps {
  // Smart state to be passed to dummy through its props
}

// Dummy Component types
export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & IHandlers;

// Children is required by baseui props, but dont need anymore.
//export interface IDummyPropsLite extends Omit<IDummyProps, 'children'> {}

export interface IDummyOwnProps {
  // Props needed only by the dummy component
  engine?: StandardEngine;
  theme?: string;
}

// Types for event handlings
export interface IHandlers {}
