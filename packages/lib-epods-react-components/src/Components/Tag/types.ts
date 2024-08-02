import { TagProps } from 'baseui/tag';
import { BaseCustomProps } from '../../Utilities/types/SharedProps';

export interface Theme {
  indigo: 'indigo';
  cyan: 'cyan';
  'blue-grey': 'blue-grey';
  outline: 'outline';
  'outline-indigo': 'outline-indigo';
  'outline-cyan': 'outline-cyan';
  'outline-blue-grey': 'outline-blue-grey';
}

export type TSize = 'mini' | 'compact' | 'default' | 'large';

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

type ISharedExternalProps = Omit<Omit<TagProps, 'color'>, 'size'>; // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps &
  BaseCustomProps &
  Omit<Omit<Omit<React.ComponentProps<'button'>, 'ref'>, 'onClick'>, 'onKeyDown'>; //ISharedExternalProps - & React.ComponentPropsWithRef<'span'>

/**
 * ---------------------------------
 * Smart Component types
 * ---------------------------------
 */
export type ISmartProps = ISharedExternalProps & ISmartCustomProps;
export type ISmartCustomProps = ISmartOwnProps & ISharedProps;

// Props to pass and be only used by smart component
export interface ISmartOwnProps {
  /**
   * Defines the variant of the component
   */
  theme?: 'indigo' | 'cyan' | 'blue-grey' | 'outline' | 'outline-indigo' | 'outline-cyan' | 'outline-blue-grey';
  /**
   * Sizes of the tag - exposed to the client
   */
  size?: TSize;
}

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
  theme: 'indigo' | 'cyan' | 'blue-grey' | 'outline' | 'outline-indigo' | 'outline-cyan' | 'outline-blue-grey';
  /**
   * Sizes of the tag
   */
  tagSize?: TSize;
}

/**
 * ---------------------------------
 * Types for event handlings
 * ---------------------------------
 */
export interface IHandlers {}
