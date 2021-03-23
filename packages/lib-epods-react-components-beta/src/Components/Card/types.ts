import { CardProps } from 'baseui/card';
import { BaseCustomProps } from '../../Utilities/types/SharedProps';
import { ReactNode } from 'react';

// export const TYPE = {
// 	select: 'select',
// 	search: 'search',
// };

// export const SIZE = {
// 	default: 'default',
// 	compact: 'compact',
// 	large: 'large',
// };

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
	 * Icon of the card, it has a default value
	 */
	icon?: string;
	/**
	 * Add "..." to the end of the header text.
	 */
	headerEllipsis?: boolean;
	/**
	 * The content of the card
	 */
	children?: ReactNode;
}

type ISharedExternalProps = Omit<Omit<CardProps, "title">, "headerImage">; // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps & BaseCustomProps;

/**
 * ---------------------------------
 * Smart Component types
 * ---------------------------------
 */
export type ISmartProps = ISmartCustomProps & ISharedExternalProps;
export type ISmartCustomProps = ISmartOwnProps & ISharedProps;

// Props to pass and be only used by smart component
interface ISmartOwnProps {}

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
export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & ISharedExternalProps & IHandlers;

interface IDummyOwnProps {}

/**
 * ---------------------------------
 * Types for event handlings
 * ---------------------------------
 */
export interface IHandlers {
	// onChangeHandler: SelectProps['onChange'];
}
