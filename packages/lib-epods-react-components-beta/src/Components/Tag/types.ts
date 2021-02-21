import { ReactNode } from 'react';
import { TagProps, KIND, VARIANT } from 'baseui/tag';
import { BaseCustomProps } from '../../Utilities/types/SharedProps';


/**
 * ---------------------------------
 * Dummy and Smart shared props
 * ----------------------------------
 */
interface ISharedOwnProps {
	variant?: keyof VARIANT;
	kind?: Exclude<keyof KIND, 'custom'>;
	closeable?: boolean;
	disabled?: boolean;
	onClick?: (e: Event, children?: ReactNode) => void;
	onActionClick?: (e: Event, children?: ReactNode) => void;
	children: React.ReactNode;
}

// External libraries props shared between smart and dummy
type ISharedExternalProps = TagProps;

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
