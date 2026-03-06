import { TagProps } from 'baseui/tag';
import { BaseCustomProps } from '../../Utilities/types/SharedProps';

export declare const TTheme: {
  indigo: 'indigo';
  cyan: 'cyan';
  'blue-grey': 'blue-grey';
  outline: 'outline';
  'outline-indigo': 'outline-indigo';
  'outline-cyan': 'outline-cyan';
  'outline-blue-grey': 'outline-blue-grey';
};

export declare const TSize: {
  default: 'default';
  mini: 'mini';
  compact: 'compact';
  large: 'large';
};

/**
 * ---------------------------------
 * Dummy and Smart shared props
 * ----------------------------------
 */
export interface ISharedOwnProps {
  customColor?: string;
  textColor?: string;
  actionHoverColor?: string;
  actionIconColor?: string;
  hoverColor?: string;
  activeColor?: string;
  actionActiveColor?: string;
  className?: string;
}
// Omiting "onActionKeyDown" from baseUI types as we are using custom AcrionButton with "component" overrides and it has another type.
// We want to use "onKeydown" type from button also here which is "React.KeyboardEventHandler<HTMLButtonElement>".
type ISharedExternalProps = Omit<TagProps, 'color' | 'size' | 'onActionKeyDown'>; // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps &
  BaseCustomProps &
  Omit<React.ComponentProps<'button'>, 'ref' | 'onClick' | 'onKeyDown'>; //ISharedExternalProps - & React.ComponentPropsWithRef<'span'>

/**
 * ---------------------------------
 * Smart Component types
 * ---------------------------------
 */
export type ISmartProps = ISharedExternalProps & ISmartCustomProps;
export type ISmartCustomProps = ISmartOwnProps & ISharedProps;

// Props to pass and be only used by smart component
export type ISmartOwnProps = {
  /**
   * Defines the variant of the component
   */
  theme?: keyof typeof TTheme;
  /**
   * Sizes of the tag - exposed to the client
   */
  size?: keyof typeof TSize;
  //Including our custom "onActionKeyDown" type  also from ISmartOwnProps
} & IHandlers;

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
  /**
   * Defines the variant of the component
   */
  theme: keyof typeof TTheme;
  /**
   * Sizes of the tag
   */
  tagSize?: keyof typeof TSize;
}

/**
 * ---------------------------------
 * Types for event handlings
 * ---------------------------------
 */
export interface IHandlers {
  //to support keyboard event on Tag  Action Button.
  onActionKeyDown?: React.KeyboardEventHandler<HTMLButtonElement>;
}
