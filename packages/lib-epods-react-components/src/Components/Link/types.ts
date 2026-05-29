import React from 'react';
import { StyleObject } from 'styletron-react';
import { BaseCustomProps } from '../../Utilities/types/SharedProps';

export const LINK_SIZE = {
  DEFAULT: 'default',
  COMPACT: 'compact',
  MINI: 'mini',
} as const;

export const LINK_AS = {
  ANCHOR: 'a',
  BUTTON: 'button',
} as const;

export const ICON_POSITION = {
  BEFORE: 'before',
  AFTER: 'after',
} as const;

export type LinkAs = (typeof LINK_AS)[keyof typeof LINK_AS];
export type TIconPosition = (typeof ICON_POSITION)[keyof typeof ICON_POSITION];

export declare const Size: {
  readonly default: 'default';
  readonly compact: 'compact';
  readonly mini: 'mini';
};

/**
 * It can be a generic string, since as a requeriment we must be able to set the font size (e.g. 20px)
 */
export type TSize = keyof typeof Size | (string & Record<never, never>);

export interface ISharedOwnProps {
  /**
   * Renders component in disabled state
   * Applies ONLY for component as button
   */
  disabled?: boolean;
  /**
   * An icon rendered at the start of the input
   */
  iconBefore?: React.ReactNode;
  /**
   * An icon rendered at the end of the input
   */
  iconAfter?: React.ReactNode;
  /**
   * Text within the link
   */
  children?: React.ReactNode;
  /**
   * Sizes of the link
   */
  size?: TSize;
  /**
   * Add copatibility with reacct-router. as property not working as spected
   */
  to?: string;
  /**
   * Add custom styles to the icon if it is defined with iconBefore or iconAfter
   */
  iconStyles?: StyleObject;
  /** Control underline behavior */
  isUnderlined?: boolean;
  /** The element type to render as */
  as?: LinkAs | (string & Record<never, never>);
}

// Props for renderIcon helper function
export type RenderIconParams = {
  icon: React.ReactNode | undefined;
  position: TIconPosition;
  size: TSize;
  props: IDummyProps;
  iconStylesProp: StyleObject | undefined;
  css: (style: StyleObject) => string;
  iconBeforeStyles: (props: IDummyProps) => StyleObject;
  iconAfterStyles: (props: IDummyProps) => StyleObject;
  iconStyles: (props: IDummyProps, customStyles?: StyleObject) => StyleObject;
};

type ISharedExternalProps = {}; // External libraries props shared between smart and dummy
type ISharedProps = ISharedOwnProps & BaseCustomProps & Omit<React.ComponentProps<'a'>, 'ref'>; //ISharedExternalProps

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
