import { PopoverProps } from 'baseui/popover';
import { StandardEngine } from 'styletron-react';
import { ReactNode } from 'react';
import { BaseCustomProps } from '../../Utilities/types/SharedProps';
export interface State {
	isOpen: boolean;
}

export interface STATE_CHANGE_TYPE {
	open: 'open';
	close: 'close';
}

export type StateReducer = (
	stateChangeType: STATE_CHANGE_TYPE[keyof STATE_CHANGE_TYPE],
	nextState: State,
	currentState: State,
) => State;

export interface ACCESSIBILITY_TYPE {
	none: 'none';
	menu: 'menu';
	tooltip: 'tooltip';
}

export interface TRIGGER_TYPE {
	click: 'click';
	hover: 'hover';
}

export interface TETHER_PLACEMENT {
	auto: 'auto';
	topLeft: 'topLeft';
	top: 'top';
	topRight: 'topRight';
	rightTop: 'rightTop';
	right: 'right';
	rightBottom: 'rightBottom';
	bottomRight: 'bottomRight';
	bottom: 'bottom';
	bottomLeft: 'bottomLeft';
	leftBottom: 'leftBottom';
	left: 'left';
	leftTop: 'leftTop';
}

/**
 * ---------------------------------
 * Dummy and Smart shared props
 * ----------------------------------
 */
interface ISharedOwnProps {
	title?: string;
	expanded?: boolean;
	icon?: string;
	for?: string;
	name?: string;
	size?: string;
	color?: string;
	theme?: 'default' | 'tooltip' | undefined;
	rightClick?: boolean;
}

// External libraries props shared between smart and dummy
type ISharedExternalProps = PopoverProps;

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
 * Dummy Component types
 * ----------------------------------
 */
export type IDummyProps = IDummyOwnProps
	& ISmartOwnStateToDummyProps
	& ISharedProps
	& ISharedExternalProps
	& IHandlers;

// Props needed only by the dummy component
export interface IDummyOwnProps { }


/**
 * ---------------------------------
 * Types for event handlings
 * ----------------------------------
 */
export interface IHandlers {
	// onChangeHandler: SelectProps['onChange'];
}
