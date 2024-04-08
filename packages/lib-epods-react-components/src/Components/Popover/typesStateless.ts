import { PopoverProps } from 'baseui/popover';
import { BaseCustomProps } from '../../Utilities/types/SharedProps';

export declare const State : {
	isOpen: boolean,
}

export declare const STATE_CHANGE_TYPE : {
	open: 'open';
	close: 'close';
}

export type StateReducer = (
	stateChangeType: keyof typeof STATE_CHANGE_TYPE,
	nextState:keyof typeof State,
	currentState: keyof typeof State,
) => keyof typeof State;

export declare const AccessibilityType : {
	none: 'none';
	menu: 'menu';
	tooltip: 'tooltip';
}

export declare const TriggerType : {
	click: 'click';
	hover: 'hover';
}

export declare const TetherPlacement : {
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

declare const Size : {
	large: 'large',
	default:  'default',
	compact: 'compact',
	mini: 'mini'
}

export type TSize = keyof typeof Size | string;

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
	children?: JSX.Element,
}

// External libraries props shared between smart and dummy
type ISharedExternalProps = Omit<PopoverProps, 'overrides' | 'children'>;

type ISharedProps = ISharedOwnProps & BaseCustomProps;

/**
 * ---------------------------------
 * Smart Component types
 * ---------------------------------
 */
export type ISmartProps = ISmartCustomProps & ISharedExternalProps;
export type ISmartCustomProps = ISharedProps;

// Props to pass and be only used by smart component
// Sonar cube recommends us to remove interfaces with empty members
// export interface ISmartOwnProps { }

// export type ISmartState = ISmartOwnState & ISmartOwnStateToDummyProps;

// State to be defined and used only inside smart component (i.e: to calculate other internal states and/or dummy props)
// Sonar cube recommends us to remove interfaces with empty members
// interface ISmartOwnState { }

// Smart state to be passed to dummy through its props
// Sonar cube recommends us to remove interfaces with empty members
// export interface ISmartOwnStateToDummyProps { }

/**
 * ---------------------------------
 * Dummy Component types
 * ----------------------------------
 */
export type IDummyProps = ISharedProps & ISharedExternalProps;

// Props needed only by the dummy component
// Sonar cube recommends us to remove interfaces with empty members
// export interface IDummyOwnProps { }

/**
 * ---------------------------------
 * Types for event handlings
 * ----------------------------------
 */
// Sonar cube recommends us to remove interfaces with empty members
// export interface IHandlers {
	// onChangeHandler: SelectProps['onChange'];
// }
