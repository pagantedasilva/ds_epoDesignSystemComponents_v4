import { RadioGroupProps } from 'baseui/radio';
import { BaseCustomFormProps } from '../../Utilities/types/SharedProps';

export type IItemType = {
  label: string;
  value: string;
  description?: string;
  disabled?: boolean;
};

export declare const Size: {
  readonly default: 'default';
  readonly compact: 'compact';
  readonly mini: 'mini';
  readonly large: 'large';
};

/**
 * It can be a generic string, since as a requeriment we must be able to set the size (e.g. 20px)
 */
export type TSize = keyof typeof Size | (string & Record<never, never>);

export type TTextDisplayMode = 'truncated' | 'wrapped';

export type TAlign = 'horizontal' | 'vertical';

/**
 * ---------------------------------
 * Dummy and Smart shared props
 * ----------------------------------
 */
export interface ISharedOwnProps {
  /**
   * Array of radio button components
   */
  items?: IItemType[];
  /**
   * How to position radio buttons in the group
   */
  align?: TAlign;
  legend?: string;
  /**
   * Sizes of the radios in the group
   */
  size?: TSize;
  /**
   * Controls how the text is displayed: either truncated or wrapped into multiple lines
   */
  textDisplayMode?: TTextDisplayMode;
  /**
   * Renders the radios in a warning state
   */
  warning?: boolean;
}

// External libraries props shared between smart and dummy
type ISharedExternalProps = RadioGroupProps;

type ISharedProps = ISharedOwnProps & BaseCustomFormProps & Omit<React.ComponentProps<'div'>, 'ref'>;

/**
 * ---------------------------------
 * Smart Component types
 * ---------------------------------
 */
export type ISmartProps = ISmartCustomProps & ISharedExternalProps;
export type ISmartCustomProps = ISmartOwnProps & ISharedProps;

// Props to pass and be only used by smart component
// exported because o STORYBOOK
export interface ISmartOwnProps {}

export type ISmartState = ISmartOwnState & ISmartOwnStateToDummyProps;

// State to be defined and used only inside smart component (i.e., to calculate other internal states and/or dummy props)
export interface ISmartOwnState {}

// Smart state to be passed to dummy through its props
export interface ISmartOwnStateToDummyProps {}

/**
 * ---------------------------------
 *  Dummy Component types
 * ---------------------------------
 */
export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & ISharedExternalProps & IHandlers;

export interface IDummyOwnProps {}

/**
 * ---------------------------------
 * Types for event handlings
 * ---------------------------------
 */
export interface IHandlers {}
