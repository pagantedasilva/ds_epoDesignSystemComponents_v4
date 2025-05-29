import { ButtonProps } from 'baseui/button';
import { ReactNode } from 'react';

export declare const THEME: {
  readonly primary: 'primary';
  readonly secondary: 'secondary';
  readonly tertiary: 'tertiary';
  readonly minimal: 'minimal';
  readonly tab: 'tab';
  readonly toggle: 'toggle';
  readonly outline: 'outline';
  readonly 'tertiary-phantom': 'tertiary-phantom';
  readonly 'toggle-phantom': 'toggle-phantom';
  readonly input: 'input';
  readonly inverted: 'inverted';
  readonly 'minimal-inverted': 'minimal-inverted';
};
export declare const SHAPE: {
  readonly default: 'default';
  readonly pill: 'pill';
  readonly round: 'round';
  readonly square: 'square';
  readonly first: 'first';
  readonly last: 'last';
};
export declare const MODE: {
  readonly checkbox: 'checkbox';
  readonly radio: 'radio';
};

// Dummy and Smart shared props
export interface ISharedOwnProps {
  /**
   * Defines the variant of the component
   */
  theme?: keyof typeof THEME;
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
  shape?: keyof typeof SHAPE;
  /**
   * Defines the mode of the component (used internally in ButtonGroups)
   */
  mode?: keyof typeof MODE;
  /**
   * Rendered HTML element
   */
  $as?: 'a' | 'button';
  /**
   * Internal property for managing the shapes of the elements within a ButtonGroup
   */
  buttonGroupShape?: keyof typeof SHAPE;
  /**
   * @deprecated (Will be removed in upcoming versions, use buttonGroupShape prop instead)
   * Internal property for managing the shapes of the elements within a ButtonGroup
   */
  buttongroupShape?: keyof typeof SHAPE;
  /**
   * Enables the button label to contain ellipsis if necessary when set to `true`
   */
  ellipsis?: boolean;
  /**
   * Hides labels when set to `true`.
   */
  hideLabel?: boolean;
  focusInset?: boolean;
  /**
   * @deprecated (Will be removed in upcoming versions, use children prop instead)
   * Text within the button
   */
  text?: ReactNode;
  navigationStyle?: boolean;
}

type ISharedExternalProps = Omit<ButtonProps, 'shape' | 'kind'> & Partial<Pick<HTMLAnchorElement, 'href' | 'target'>>; // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps &
  Omit<React.ComponentPropsWithRef<'button'>, 'onFocus' | 'onFocus' | 'onBlur' | 'key' | 'translate'>;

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
