import { ButtonGroupProps } from 'baseui/button-group';
import { BaseCustomProps } from '../../Utilities/types/SharedProps';
import { ReactNode } from 'react';

export declare const THEME: {
	readonly primary: 'primary';
	readonly secondary: 'secondary';
	readonly tertiary: 'tertiary';
	readonly toggle: 'toggle';
	readonly 'tertiary-phantom': 'tertiary-phantom';
	readonly 'toggle-phantom': 'toggle-phantom';
};

/**
 * ---------------------------------
 * Dummy and Smart shared props
 * ---------------------------------
 */
export interface ISharedOwnProps {
	/**
	 * Defines the theme of the component
	 */
	theme?: keyof typeof THEME;
	/**
	 * Defines a gap between buttons
	 */
	columnGap?: string;
	/**
	 * Disables keyboard support for the component when set to `true`.
	 */
	disableKeyboardSupport?: boolean;
	/**
	 * Sets the initial state of the component.
	 */
	initialState?: { selected: number | number[] };
	/**
	 * Sets the orientation of the component, either 'vertical' or 'horizontal'.
	 */
	orientation?: 'vertical' | 'horizontal';
	/**
	 * Hides labels when set to `true`.
	 */
	hideLabel?: boolean;
}

// External libraries props shared between smart and dummy
type ISharedExternalProps = Omit<React.ComponentProps<'div'>, 'onClick' | 'ref'> &
	Omit<ButtonGroupProps, 'children' | 'kind'>;

type ISharedProps = ISharedOwnProps & BaseCustomProps;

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
