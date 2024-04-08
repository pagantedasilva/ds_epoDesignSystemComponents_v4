import { StatefulPopoverProps } from 'baseui/popover';
import { BaseCustomProps } from '../../Utilities/types/SharedProps';

export declare const State : {
	isOpen: boolean;
}

export declare const StateChangeType : {
	open: 'open';
	close: 'close';
}

export type StateReducer = (
	stateChangeType: keyof typeof StateChangeType,
	nextState: keyof typeof State,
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

declare const Size : {
	large: 'large',
	default:  'default',
	compact: 'compact',
	mini: 'mini'
}

export type TSize = keyof typeof Size | string;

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
	children?:  React.ReactNode,
}

// External libraries props shared between smart and dummy
type ISharedExternalProps = Omit<StatefulPopoverProps, 'overrides' | 'children'>;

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
// export interface ISmartOwnProps {}

// Sonar cube recommends us to remove interfaces with empty members
// export type ISmartState = ISmartOwnStateToDummyProps;

// State to be defined and used only inside smart component (i.e: to calculate other internal states and/or dummy props)
// Sonar cube recommends us to remove interfaces with empty members
// interface ISmartOwnState {}

// Smart state to be passed to dummy through its props
// Sonar cube recommends us to remove interfaces with empty members
// export interface ISmartOwnStateToDummyProps {}

/**
 * ---------------------------------
 * Dummy Component types
 * ----------------------------------
 */
export type IDummyProps = ISharedProps & ISharedExternalProps;

// export interface IDummyOwnProps {}

/**
 * ---------------------------------
 * Types for event handlings
 * ----------------------------------
 */
// export interface IHandlers {
// 	// onChangeHandler: SelectProps['onChange'];
// }
