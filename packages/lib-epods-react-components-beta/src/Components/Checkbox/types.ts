import { CheckboxProps } from 'baseui/checkbox';
import { BaseCustomFormProps } from '../../Utilities/types/SharedProps';
import { ReactNode } from 'react';


/**
 * ---------------------------------
 * Dummy and Smart shared props
 * ----------------------------------
 */
// Custom props shared between smart and dummy
interface ISharedOwnProps {
	/**
	 * Define custom icon to replace the check box
	 */
	checkmarkIcon?: string;
	/**
	 * Define the custom icon colour to replace the check box when checked
	 */
	checkmarkIconActive?: string;
	/**
	 * Caption for the checkbox
	 */
	description?: ReactNode;
}

// External libraries props shared between smart and dummy
type ISharedExternalProps = CheckboxProps; 

type ISharedProps = ISharedOwnProps & BaseCustomFormProps;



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
interface ISmartOwnStateToDummyProps { }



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

interface IDummyOwnProps { }



/**
 * ---------------------------------
 * Types for event handlings
 * ---------------------------------
 */
export interface IHandlers {
	// onChangeHandler: SelectProps['onChange'];
}
