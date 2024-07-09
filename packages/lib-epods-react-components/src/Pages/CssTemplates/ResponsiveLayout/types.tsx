import { ReactNode } from 'react';

// Dummy and Smart shared props
export interface ISharedOwnProps {
	/**
	 * Indicates whether the sidebar should be displayed.
	 */
	showSidebarProp: boolean;
	/**
	 * The title of the header.
	 */
	headerTitle: string;
	/**
	 * The content to be displayed in the sidebar.
	 */
	sideBarContent: ReactNode;
	/**
	 * The main content to be displayed in the primary area of the layout.
	 */
	primaryContent: ReactNode;
	/**
	 * The secondary content to be displayed in the layout.
	 */
	secondaryContent: ReactNode;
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
export interface IHandlers {}
