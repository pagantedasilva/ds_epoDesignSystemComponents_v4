import { ModalProps } from 'baseui/modal';
import React from 'react';
import { ReactNode } from 'react';
import { BaseCustomProps } from '../../Utilities/types/SharedProps';

export interface KIND {
  info: 'info';
  positive: 'positive';
  success: 'success';
  warning: 'warning';
  negative: 'negative';
  error: 'error';
  neutral: 'neutral';
}

export interface ROLE {
  dialog: 'dialog';
  alertdialog: 'alertdialog';
}

export interface CLOSE_SOURCE {
  closeButton: 'closeButton';
  backdrop: 'backdrop';
  escape: 'escape';
}

export type TSize = 'default' | 'compact' | 'mini' | string;

/**
 * ---------------------------------
 * Dummy and Smart shared props
 * ----------------------------------
 */
export interface ISharedOwnProps {
  /**
   * Header of the dialog
   */
  header?: ReactNode;
  /**
   * Icon of the header of the dialog
   */
  icon?: ReactNode;
  /**
   * Defines the variant of the component
   */
  kind?: KIND[keyof KIND];
  /**
   * Cuts the header text and adds "..." at the end
   */
  headerEllipsis?: boolean;
  /**
   * Hides the header
   */
  hideHeader?: boolean;
  /**
   * Size dialog
   */
  size?: TSize;
  /**
   * Layout dialog (original size property from baseUI)
   */
  layout?: 'auto' | 'default' | 'full';
  /**
   * Disable tooltip of clear input
   */
  disableClearTooltip?: boolean;
  /**
   * Makes the dialog draggable by the header
   */
  isDraggable?: boolean;
  /**
   * If false removes the icon on the header
   */
  displayHeaderIcon?: boolean;
  /**
   * If true, removes the backdrop and focus lock. False by default.
   */
  nonModal?: boolean;
}

// External libraries props shared between smart and dummy
type ISharedExternalProps = Omit<ModalProps, 'size'> & Omit<React.ComponentProps<'div'>, 'ref'>;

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
