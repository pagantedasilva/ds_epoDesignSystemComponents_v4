import { TagProps, VARIANT } from 'baseui/tag';
import { BaseCustomProps } from '../../Utilities/types/SharedProps';

/**
 * ---------------------------------
 * Dummy and Smart shared props
 * ----------------------------------
 */
export interface ISharedOwnProps {
	variant?: Exclude<keyof VARIANT, 'light'>;
	customColor?: string;
	textColor?: string;
	actionHoverColor?: string;
	actionIconColor?: string;
	hoverColor?: string;
	activeColor?: string;
	actionActiveColor?: string;
	className?: string;
}

type ISharedExternalProps = Omit<TagProps, 'color'>; // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps &
	BaseCustomProps &
	Omit<Omit<Omit<React.ComponentProps<'button'>, 'ref'>, 'onClick'>, 'onKeyDown'>; //ISharedExternalProps - & React.ComponentPropsWithRef<'span'>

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

export interface IDummyOwnProps {
	rootref?: any;
}

/**
 * ---------------------------------
 * Types for event handlings
 * ---------------------------------
 */
export interface IHandlers {
	// onChangeHandler: SelectProps['onChange'];
}
