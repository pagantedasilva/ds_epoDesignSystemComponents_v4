import { ButtonProps } from 'baseui/button';

export const SIZE = {
  default: 'default',
  mini: 'mini',
  compact: 'compact',
  large: 'large',
};

// Dummy and Smart shared props
export interface ISharedOwnProps {
  /**
   * Defines the variant of the component
   */
  theme?:
    | 'primary'
    | 'secondary'
    | 'tertiary'
    | 'minimal'
    | 'tab'
    | 'toggle'
    | 'outline'
    | 'tertiary-phantom'
    | 'toggle-phantom'
    | 'inverted'
    | 'minimal-inverted'
    | 'input';
  /**
   * Text within the button
   */
  text?: any;
  /**
   * An icon rendered at the start of the button
   */
  iconBefore?: string;
  /**
   * An icon rendered at the end of the button
   */
  iconAfter?: string;
  /**
   * Defines the shape of the component
   */
  shape?: 'default' | 'pill' | 'round' | 'square' | 'first' | 'last';
  /**
   * Defines the mode of the component (used internally in buttongroups)
   */
  mode?: 'checkbox' | 'radio';
  /**
   * Sets the key property
   */
  key?: any;

  ref?: React.MutableRefObject<HTMLButtonElement>;

  /**
   * Rendered HTML element
   */
  $as?: 'a' | 'button';
  parentTheme?: any;
  groupPosition?: any;
  /**
   * Internal property for managin the shapes of the elements within a buttongroup
   */
  buttongroupShape?: 'default' | 'pill' | 'round' | 'square' | 'first' | 'last';
  ellipsis?: boolean;
  hideLabel?: boolean;
  focusInset?: boolean;
  navigationStyle?: boolean;
}

type ISharedExternalProps = Omit<ButtonProps, 'shape'>; // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps &
  Omit<Omit<Omit<Omit<React.ComponentPropsWithRef<'button'>, 'onFocus'>, 'onBlur'>, 'key'>, 'translate'>;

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
