import { RadioGroupProps } from 'baseui/radio';
import { BaseCustomFormProps } from '../../Utilities/types/SharedProps';

export type IItemType = {
  label: string;
  value: string;
  description?: string;
  disabled?: boolean;
};

export type TSize = 'large' | 'default' | 'compact' | 'mini' | string;

export type TTextDisplayMode = 'truncated' | 'wrapped';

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
  align?: 'horizontal' | 'vertical' | undefined;
  legend?: string;
  /**
   * Sizes of the radios in the group
   */
  size?: TSize;
  /**
   * Controls how the text is displayed: either truncated or wrapped into multiple lines
   */
  textDisplayMode?: TTextDisplayMode;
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
export interface IHandlers {
  // onChangeHandler: SelectProps['onChange'];
}
