import { StatefulTooltipProps } from 'baseui/tooltip';
export type { TooltipProps as StatelessTooltipProps } from 'baseui/tooltip';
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

export interface ACCESSIBILITY_TYPE {
  none: 'none';
  menu: 'menu';
  tooltip: 'tooltip';
}

export type AccessibilityRelation = 'description' | 'label';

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

export type TSize = 'large' | 'default' | 'compact' | 'mini' | (string & Record<never, never>);

/**
 * ---------------------------------
 * Dummy and Smart shared props
 * ----------------------------------
 */
export interface ISharedOwnProps {
  /**
   * Text or content for the tooltip.
   */
  content?: React.ReactNode;
  /**
   * Icon as decorator at startup.
   */
  iconBefore?: string;
  /**
   * Icon as a decorator at the end.
   */
  iconAfter?: string;
  /**
   * Controls how to position the popover relative to the target. (Alias of placement)
   */
  placement?: TETHER_PLACEMENT[keyof TETHER_PLACEMENT];
  /**
   * Sets a custom set of attributes or replacement for the tooltip wrapper
   */
  anchor?: any;
  anchorProps?: any;
  /**
   * Add or override styles in the tooltip body
   */
  BodyStyle?: object;
  size?: TSize;
  /** Content that should trigger the popover to be shown (also acts as the anchor against
   * which the popover will be positioned).
   */
  children?: React.ReactNode;
  /**
   * Controls the ARIA relationship between the trigger element and the tooltip.
   * - `'description'` (default): uses `aria-describedby` — the tooltip provides
   *   supplementary information for an element that already has a label.
   * - `'label'`: uses `aria-labelledby` — the tooltip IS the accessible name
   *   of the trigger element (e.g. an icon-only button).
   */
  accessibilityRelation?: AccessibilityRelation;
}

// External libraries props shared between smart and dummy
type ISharedExternalProps = Omit<StatefulTooltipProps, 'children' | 'content'>;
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

// State to be defined and used only inside smart component (i.e., to calculate other internal states and/or dummy props)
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
