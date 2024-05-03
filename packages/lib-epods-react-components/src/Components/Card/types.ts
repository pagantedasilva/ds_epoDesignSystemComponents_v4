import { CardProps } from 'baseui/card';
import { BaseCustomProps } from '../../Utilities/types/SharedProps';
import { ReactNode } from 'react';

/**
 * ---------------------------------
 * Dummy and Smart shared props
 * ----------------------------------
 */
export interface ISharedOwnProps {
	/**
	 * Header of the card
	 */
	header?: ReactNode;
	/**
	 * Icon for the header
	 */
	icon?: ReactNode;
	/**
	 * Cuts the header text and adds "..." at the end
	 */
	headerEllipsis?: boolean;
	/**
	 * Hides the header
	 */
	hideHeader?: boolean;
	/**
	 * Set the header background color
	 */
	headerBackground?: string;
	/**
	 * Set the body background color
	 */
	bodyBackgroundColor?: string;
	/**
	 * Expands the card using all the available height
	 */
	expanded?: boolean;
	/**
	 * Hide the separator between the header and the body
	 */
	hideSeparator?: boolean;
	/**
	 * Content of the card
	 */
	children?: ReactNode;
	/**
	 * Defines the density of the card
	 */
	size?: 'default' | 'compact';
	contentProps?: any;
	contentStyles?: any;
}

type ISharedExternalProps = Omit<CardProps, 'headerImage'>; // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps &
	BaseCustomProps &
	Omit<Omit<Omit<React.ComponentPropsWithRef<'div'>, 'onClick'>, 'onFocus'>, 'onBlur'>;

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
