import { SIZE } from 'baseui/input';
import { StatefulPopoverProps } from 'baseui/popover';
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

export type TSize = 'large' | 'default' | 'compact' | 'mini' | string;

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
export interface ISharedOwnProps {
	anchorProps?: any;
	overrides?: any;
	size?: TSize;
	inverted?: boolean;
}

// External libraries props shared between smart and dummy
type ISharedExternalProps = Omit<StatefulPopoverProps, 'overrides'>;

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

// State to be defined and used only inside smart component (i.e: to calculate other internal states and/or dummy props)
interface ISmartOwnState {}

// Smart state to be passed to dummy through its props
export interface ISmartOwnStateToDummyProps {}

/**
 * ---------------------------------
 * Dummy Component types
 * ----------------------------------
 */
export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & ISharedExternalProps & IHandlers;

export interface IDummyOwnProps {}

/**
 * ---------------------------------
 * Types for event handlings
 * ----------------------------------
 */
export interface IHandlers {
	// onChangeHandler: SelectProps['onChange'];
}
