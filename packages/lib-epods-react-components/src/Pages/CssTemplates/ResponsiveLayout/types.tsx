import { ReactNode } from 'react';

// Dummy and Smart shared props
export interface ISharedOwnProps {
	showSidebarProp: boolean;
	appName: string;
}

/**
 * ---------------------------------
 * Smart Component types
 * ---------------------------------
 */
type ISharedExternalProps = Omit<React.ComponentProps<'div'>, 'ref'>;

// Props to pass and be only used by smart component
export type ISmartProps = ISmartCustomProps & ISharedExternalProps;
export type ISmartCustomProps = ISharedOwnProps;

// State to be defined and used only inside smart component (i.e., to calculate other internal states and/or dummy props)
interface ISmartOwnState {}

// Smart state to be passed to dummy through its props
interface ISmartOwnStateToDummyProps {}

/**
 * ---------------------------------
 *  Dummy Component types
 * ---------------------------------
 */
export type IDummyProps = ISharedOwnProps & ISharedExternalProps; // & ISmartOwnStateToDummyProps & IHandlers

// interface IDummyOwnProps = {}

/**
 * ---------------------------------
 * Types for event handlings
 * ---------------------------------
 */
export interface IHandlers {
}
