import { CardProps } from 'baseui/card';
import { BaseCustomProps } from '../../Utilities/types/SharedProps';
import { ReactNode } from 'react';

export const TYPE = {
	select: 'select',
	search: 'search',
};

export const SIZE = {
	default: 'default',
	compact: 'compact',
	large: 'large',
};

/**
 * ---------------------------------
 * Dummy and Smart shared props
 * ----------------------------------
 */
export interface ISharedOwnProps {
	image?: string;
	title?: string;
	icon?: string;
	children?: ReactNode;
	action?: string;
	onAction?: (e?: any) => void;
	fullHeight?: boolean;
}

type ISharedExternalProps = CardProps; // External libraries props shared between smart and dummy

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
