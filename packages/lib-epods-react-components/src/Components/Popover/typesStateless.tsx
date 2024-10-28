import { PopoverProps } from 'baseui/popover';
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
  currentState: State
) => State;

export interface AccessibilityType {
  none: 'none';
  menu: 'menu';
  tooltip: 'tooltip';
}

export interface TriggerType {
  click: 'click';
  hover: 'hover';
}

export interface TetherPlacement {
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

export type TSize = 'large' | 'default' | 'compact' | 'mini' | string;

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
type ISharedExternalProps = Omit<PopoverProps, 'overrides'>;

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
