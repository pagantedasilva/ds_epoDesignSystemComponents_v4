import { ToastProps } from 'baseui/toast';
import { BaseCustomProps } from '../../Utilities/types/SharedProps';
import React from 'react';

export declare const KIND: {
  readonly info: 'info';
  readonly positive: 'positive';
  readonly warning: 'warning';
  readonly negative: 'negative';
  readonly neutral: 'neutral';
};

/**
 * ---------------------------------
 * Dummy and Smart shared props
 * ----------------------------------
 */
export interface ISharedOwnProps {
  /**
   * Notification text content
   */
  text?: string;
  /**
   * Notification title (bold text)
   */
  title?: string;
  /**
   * Different colors for different notifications.
   */
  theme?: keyof typeof KIND;
  /**
   * Link configuration object
   */
  link?: {
    text: string;
    url?: string;
    action?: (e?) => void;
  };
  /**
   * Button configuration object
   */
  externalLink?: {
    text: string;
    action?: (e?) => void;
  };
  /**
   * Notification box shadow
   */
  shadow?: boolean;
  /**
   * Disable tooltip of clear input
   */
  disableClearTooltip?: boolean;
  /**
   * Children of the notification
   */
  children?: React.ReactNode;
  /**
   * Hides notification icon
   */
  showIcon?: boolean;
  /**
   * Overrides notification icon
   */
  overrideIcon?: string;
}

// External libraries props shared between smart and dummy
type ISharedExternalProps = Omit<ToastProps, 'children'>;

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
export interface ISmartOwnState {}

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
export interface IHandlers {}
