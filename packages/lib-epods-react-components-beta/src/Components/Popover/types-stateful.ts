import { StatefulPopoverProps } from 'baseui/popover';
import { StandardEngine } from 'styletron-react';
import { ReactNode } from 'react';
import { BaseCustomProps } from '../../Utilities/types/SharedProps';


export interface ISmartState {}


/**
 * ---------------------------------
 * Dummy and Smart shared props
 * ----------------------------------
 */
export interface ISharedOwnProps {
	engine?: StandardEngine;
	title?: string;
	expanded?: boolean;
	children?: ReactNode;
	icon?: string;
	for?: string;
	name?: string;
	size?: string;
	color?: string;
	theme?: 'default' | 'tooltip' | undefined;
	rightClick?: boolean;
}

type ISharedExternalProps = StatefulPopoverProps; // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps & ISharedExternalProps;

// Smart Component types
export type IPopoverProps = ISmartOwnProps & ISharedProps;

export interface ISmartOwnProps {
	// Props to pass and be only used by smart component
}

// interface ISmartOwnState {} // State to be defined and used only inside smart component (i.e: to calculate other internal states and/or dummy props)

export interface ISmartOwnStateToDummyProps {
	// Smart state to be passed to dummy through its props
}


/**
 * ---------------------------------
 * Dummy Component types
 * ----------------------------------
 */
export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & IHandlers;

export interface IDummyOwnProps {
	// Props needed only by the dummy component
	engine?: StandardEngine;
	theme?: string;
	fit?: 'full-height' | 'full-width';
	space?: 'm-0' | 'm-xs' | 'm-s' | 'm-m' | 'm-l' | 'm-xl' | 'm-auto';
}


/**
 * ---------------------------------
 * Types for event handlings
 * ----------------------------------
 */
export interface IHandlers {
	// onChangeHandler: SelectProps['onChange'];
}
