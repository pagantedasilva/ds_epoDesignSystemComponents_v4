import { StandardEngine } from 'styletron-react';
import { ReactNode } from 'react';

export interface INavLink {
	to: string;
	label: string;
	exact?: boolean;
	strict?: boolean;
	activeStyle?: {};
	activeClassName?: string;
}

// // Dummy and Smart shared props
export interface ISharedOwnProps {
	collapsed?: boolean;
	disabled?: boolean;
	iconBefore?: string;
	iconAfter?: string;
	children?: React.ReactNode;
	htmlFor?: string;
	navLink?: INavLink;
	bold?: boolean; // TODO
	iconColor?: string; // TODO
}

type ISharedExternalProps = {}; // External libraries props shared between smart and dummy
type ISharedProps = ISharedOwnProps & React.ComponentPropsWithRef<'a'>;

/**
 * ---------------------------------
 * Smart Component types
 * ---------------------------------
 */
export type ISmartProps = ISharedProps & ISharedExternalProps; //ISmartOwnProps &

// Props to pass and be only used by smart component
interface ISmartOwnProps {}

export type ISmartState = ISmartOwnState & ISmartOwnStateToDummyProps;

// State to be defined and used only inside smart component (i.e., to calculate other internal states and/or dummy props)
interface ISmartOwnState {}

// Smart state to be passed to dummy through its props
// exported because of STORYBOOK
export interface ISmartOwnStateToDummyProps {}

/**
 * ---------------------------------
 *  Dummy Component types
 * ---------------------------------
 */
export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & ISharedExternalProps & IHandlers;

// exported because of STORYBOOK
export interface IDummyOwnProps {
	isSidebar?: boolean;
}

/**
 * ---------------------------------
 * Types for event handlings
 * ---------------------------------
 */
export interface IHandlers {
	// onChangeHandler: SelectProps['onChange'];
}
