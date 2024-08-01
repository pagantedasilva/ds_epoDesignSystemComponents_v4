import { AnchorProp, DrawerOverrides, DrawerProps, SizeProp } from 'baseui/drawer';
import { ReactNode } from 'react';
import { BaseCustomProps } from '../../Utilities/types/SharedProps';

/**
 * ---------------------------------
 * Dummy and Smart shared props
 * ----------------------------------
 */
export interface ISharedOwnProps {
  /**
   * Title on the top
   */
  maintitle?: ReactNode;
  /**
   * Subtitle on the top
   */
  subtitle?: ReactNode;
  /**
   * Adds a margin on the top, for the content and the close button
   */
  offset?: string;
  /**
   * Sets the z-index attribute
   */
  zIndex?: number;
  /**
   * Remove paddings for full width content like navigation lists
   */
  noLateralMargins?: boolean;
  /**
   * Makes the drawer detachable from where it appears initially fixed.
   */
  dettachable?: boolean;
  /**
   * Disable tooltip of clear input
   */
  disableClearTooltip?: boolean;
  /**
   * Defines if the focus can move out of the drawer
   */
  focusLock?: boolean;
  /** Sets whether the Drawer should be displayed by easing in and out */
  animate?: boolean;
  isOpen?: boolean;
  /** If true, focus will shift to the first interactive element within the drawer.
   * If false, the drawer container itself will receive focus.
   * Moving focus into a newly opened drawer is important for accessibility purposes, so please be careful!
   */
  autoFocus?: boolean;
  /** Whether the modal should be closeable by the user
   *  (either via escape, backdrop click, etc). You can set this to
   * false if your modal has an action that the user must take before closing.*/
  closeable?: boolean;
  /** Controls the size of the modal (primarily width).
   * Can be a SIZE constant or css width property value. */
  size?: SizeProp;
  anchor?: AnchorProp;
  overrides?: DrawerOverrides;
  /** Whether the backdrop should be present */
  showBackdrop?: boolean;
}

// Omitted some obligatory props on migration for compability reasons with the previous version.
type ISharedExternalProps = Omit<
  DrawerProps,
  'animate' | 'isOpen' | 'autoFocus' | 'closeable' | 'overrides' | 'size' | 'anchor' | 'showBackdrop'
>; // External libraries props shared between smart and dummy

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
