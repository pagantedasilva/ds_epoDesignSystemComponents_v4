import { ReactNode } from 'react';
import { BaseCustomProps } from '../../Utilities/types/SharedProps';
import { ReactFocusLockProps } from 'react-focus-lock';

/**
 * ---------------------------------
 * Dummy and Smart shared props
 * ----------------------------------
 */
export interface ISharedOwnProps {
  /**
   * Determines whether the component is open or closed.
   */
  isOpen: boolean;

  /**
   * Function to be called when the component needs to be closed,
   * typically triggered by some user action like clicking a close button.
   */
  onClose: () => void;

  /**
   * If true, displays a backdrop behind the component. The backdrop
   * is typically used to dim or obscure the background content.
   */
  backdrop?: boolean;

  /**
   * Enables or disables the shadow effect around the component,
   * providing a sense of depth or emphasis.
   */
  shadow?: boolean;

  /**
   * If true, the component will close when a click is detected outside of it.
   */
  closeOnClickOutside?: boolean;

  /**
   * If true, the component will be displayed as an overlay (fixed position)
   * over the other content. If false, it will be part of the regular document flow.
   */
  asOverlay?: boolean;

  /**
   * Specifies the side from which the component appears.
   * Can be 'left', 'right', 'top', or 'bottom'.
   */
  anchorPosition?: 'left' | 'right' | 'top' | 'bottom';

  /**
   * Optional width for the component. Can be any valid CSS width value.
   */
  width?: string;

  /**
   * Optional height for the component. Can be any valid CSS width value.
   */
  height?: string;

  /**
   * If true, the component will stretch to the full height of the viewport.
   * Useful for full-screen components.
   */
  fullHeight?: boolean;

  /**
   * Push down the content of side canvas with offset pixels
   */
  offset?: string;

  /**
   * When true, `offset` positions the whole panel below it (instead of padding the content),
   * so the panel sits below a fixed header rather than behind it.
   * @default false
   */
  offsetContainer?: boolean;

  /**
   * Children elements to be rendered inside the component.
   * This allows for content flexibility within the component.
   */
  children: ReactNode;

  /**
   * If true, automatically focuses the first interactive element when opened.
   * @default false
   */
  autoFocus?: boolean;

  /**
   * If true, returns focus to the trigger element when the SideCanvas closes.
   * @default false
   */
  returnFocus?: boolean;

  /**
   * Array of refs to elements that should be included in the focus lock scope.
   */
  shards?: React.RefObject<HTMLElement>[];

  /**
   * Override default ReactFocusLock props or provide additional configuration
   * and allow setting any other ReactFocusLock props not explicitly exposed by SideCanvas.
   */
  focusLockOverrides?: Partial<ReactFocusLockProps>;
}

type ISharedExternalProps = {}; // External libraries props shared between smart and dummy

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
export interface IHandlers {}

/**
 * ---------------------------------
 * Internal component props
 * ---------------------------------
 */
export interface BackdropProps {
  backdrop: boolean;
  backdropStyle: string;
  onClose: () => void;
}

export interface SideCanvasContentProps {
  sideCanvasStyle: string;
  effectiveRef: React.Ref<HTMLDivElement> | React.RefObject<HTMLDivElement>;
  handleKeyDown: (event: React.KeyboardEvent<HTMLDivElement>) => void;
  children: React.ReactNode;
}
