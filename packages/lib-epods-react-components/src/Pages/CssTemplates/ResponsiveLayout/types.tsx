import { ReactNode } from 'react';

// Dummy and Smart shared props
export interface ISharedOwnProps {
  /**
   * The title of the header.
   */
  headerTitle?: string;
  /**
   * The content to be displayed in the sidebar.
   */
  sideBarContent?: ReactNode;
  /**
   * The main content to be displayed in the primary area of the layout.
   */
  primaryContent?: ReactNode;
  /**
   * The secondary content to be displayed in the layout.
   */
  secondaryContent?: ReactNode;
  /**
   * changeContent
   */
  changeContent?: 'content' | 'sideContent';
}

/**
 * ---------------------------------
 * Smart Component types
 * ---------------------------------
 */
type ISharedExternalProps = Omit<React.ComponentProps<'div'>, 'ref'>;

// Props to pass and be only used by smart component
export type ISmartProps = ISmartCustomProps & ISharedExternalProps;
export type ISmartCustomProps = ISharedOwnProps;

/**
 * ---------------------------------
 *  Dummy Component types
 * ---------------------------------
 */
export type IDummyProps = ISharedOwnProps & ISharedExternalProps; // & ISmartOwnStateToDummyProps & IHandlers

// interface IDummyOwnProps = {}

/**
 * ---------------------------------
 * Types for event handlings
 * ---------------------------------
 */
export interface IHandlers {}
