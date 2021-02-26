import { AccordionProps, StatefulPanelProps } from 'baseui/accordion';
import { StandardEngine } from 'styletron-react';
import { ReactNode } from 'react';
import { BaseCustomProps } from '../../Utilities/types/SharedProps';


/**
 * ---------------------------------
 * Dummy and Smart shared props
 * ----------------------------------
 */
export interface ISharedOwnProps {
	engine?: StandardEngine;
	title?: ReactNode;
	expanded?: boolean;
	children?: ReactNode;
	action?: string;
	onAction?: (e?: Event) => void;
	withoutContainer?: boolean;
}

type ISharedExternalProps = StatefulPanelProps //AccordionProps & StatefulPanelProps; // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps & BaseCustomProps;



/**
 * ---------------------------------
 * Smart Component types
 * ---------------------------------
 */
export type ISmartProps = ISmartCustomProps & ISharedExternalProps
export type ISmartCustomProps = ISmartOwnProps & ISharedProps

// Props to pass and be only used by smart component
interface ISmartOwnProps { }

export type ISmartState = ISmartOwnState & ISmartOwnStateToDummyProps;

// State to be defined and used only inside smart component (i.e: to calculate other internal states and/or dummy props)
interface ISmartOwnState { }

// Smart state to be passed to dummy through its props
// exported because of STORYBOOK	
export interface ISmartOwnStateToDummyProps { 
	status?: boolean,
}



/**
 * ---------------------------------
 *  Dummy Component types
 * ---------------------------------
 */
export type IDummyProps = IDummyOwnProps
	& ISmartOwnStateToDummyProps
	& ISharedProps
	& ISharedExternalProps
	& IHandlers;


// exported because of STORYBOOK	
export interface IDummyOwnProps { }



/**
 * ---------------------------------
 * Types for event handlings
 * ---------------------------------
 */
export interface IHandlers {
	// onChangeHandler: SelectProps['onChange'];
}
