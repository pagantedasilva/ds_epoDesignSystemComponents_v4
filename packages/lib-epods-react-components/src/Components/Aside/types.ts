import { StyleObject } from 'styletron-react';

export type TPinMode = { default: boolean } | false | undefined;

export type TOrientation = 'left' | 'right';

/**
 * ---------------------------------
 * Dummy and Smart shared props
 * ----------------------------------
 */
interface ISharedOwnProps {
  /**
   * Orientation of the Aside panel ('left' or 'right').
   * Controls which side the panel slides in from and where the resize handle appears.
   * @default 'left'
   */
  orientation?: TOrientation;
  /**
   * Default expanded state (uncontrolled). Use 'expanded' prop for controlled mode.
   */
  defaultIsExpanded?: boolean;
  /**
   * Default size index (uncontrolled). Use 'sizeIndex' prop for controlled mode.
   */
  defaultSizeIndex?: number;
  /**
   * Customisable sizes of the container. Default values are 400, 800, 1200 (in pixels)
   */
  containerSizes?: number[];
  /**
   * Controlled expanded state. When provided, component expansion is controlled externally.
   * Use with onClose callback to sync state changes.
   */
  expanded?: boolean;
  /**
   * Controlled pin state. When provided, pin mode is controlled externally.
   * Use with onPinModeChanged callback to sync state changes.
   */
  pinned?: boolean;
  /**
   * Display pin button
   */
  pinable?: boolean;
  /**
   * Default pin state (uncontrolled). Use 'pinned' prop for controlled mode.
   */
  pinMode?: TPinMode;
  /**
   * Display close button
   */
  closeable?: boolean;
  /**
   * Minimum width in pixels for the overlay panel.
   * @default 200
   */
  minimumOverlayWidth?: number;
  /**
   * Maximum width in pixels for the overlay panel.
   *
   */
  maximumOverlayWidth?: number;
  /**
   * Initial width in pixels for the overlay panel on mount.
   *
   * Priority (highest to lowest):
   * 1. initialOverlayWidth (if provided, overrides size buttons)
   * 2. containerSizes[defaultSizeIndex] (if defaultSizeIndex is set)
   * 3. First size in containerSizes or default widths
   */
  initialOverlayWidth?: number;
  /**
   * Styles applied for header of the overlay
   */
  headerStyle?: StyleObject;
  /**
   * Styles applied for body of the overlay (rendered children)
   */
  bodyStyle?: StyleObject;
  /**
   * Styles applied for container of the overlay (inside the body)
   */
  overlayContainerStyle?: StyleObject;
  /**
   * Controlled size index (0=S, 1=M, 2=L). When provided, size selection is controlled externally.
   * Use with onSizeChanged callback to sync state changes.
   */
  sizeIndex?: number;
  /**
   * Callback fired when the close button is clicked.
   *
   * @param params - Object containing event and new open state
   * @param params.event - Mouse event from the close button
   * @param params.isOpen - New open state (always false when closing)
   */
  onClose?: (params: { event: React.MouseEvent<HTMLButtonElement, MouseEvent>; isOpen: boolean }) => void;
  /**
   * Callback fired when the pin button is toggled.
   *
   * @param params - Object containing event and new pin state
   * @param params.event - Mouse event from the pin button
   * @param params.isPinned - New pin state (true = pinned, false = unpinned)
   */
  onPinModeChanged?: (params: { event: React.MouseEvent<HTMLButtonElement, MouseEvent>; isPinned: boolean }) => void;
  /**
   * Callback fired when a size button (S/M/L) is clicked or when dragging deselects preset size.
   *
   * @param params - Object containing event and selected size index
   * @param params.event - Mouse event from the size button or drag event
   * @param params.selectedIndex - Index of selected size (0=S, 1=M, 2=L, -1=custom/no selection)
   */
  onSizeChanged?: (params: { event: React.SyntheticEvent<HTMLButtonElement>; selectedIndex: number }) => void;
  /**
   * Callback fired when resize is complete (on drag end)
   */
  onWidthChanged?: (width: number) => void;
  /**
   * Callback fired continuously during resize drag operation.
   * Allows the container to react in real-time to width changes while dragging.
   *
   * @param width - Current width of the Aside panel during drag
   */
  onDragging?: (width: number) => void;
  /**
   * Callback for click outside event
   */
  onClickOutside?: () => void;
  /**
   * Custom keyboard handler for resize functionality.
   *
   * Allows implementing custom keyboard-based resizing (e.g., arrow keys to adjust width).
   * The handler provides element references and current orientation for implementing resize logic.
   *
   * @param e - Keyboard event from the resize handle
   * @param resizeContext.asideRef - Reference to the Aside panel element (the visible sliding panel)
   * @param resizeContext.pinnedSpaceRef - Reference to the layout spacer element positioned behind the Aside.
   *                                        When pinned, this spacer pushes content aside to make room for the Aside panel.
   *                                        When unpinned, it has zero width and the Aside overlays the content.
   * @param resizeContext.orientation - Current orientation of the Aside ('left' or 'right')
   */
  onKeyDownResize?: (
    e: React.KeyboardEvent<HTMLDivElement>,
    resizeContext: {
      asideRef: React.RefObject<HTMLDivElement>;
      pinnedSpaceRef: React.RefObject<HTMLDivElement>;
      orientation: TOrientation;
      minimumOverlayWidth: number;
      maximumOverlayWidth: number;
    }
  ) => void;
}

type ISharedExternalProps = {}; // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps & Omit<React.ComponentProps<'div'>, 'ref'>;

/**
 * ---------------------------------
 * Smart Component types
 * ---------------------------------
 */
export type ISmartProps = ISmartCustomProps & ISharedExternalProps;
export type ISmartCustomProps = ISmartOwnProps & ISharedProps;

// Props to pass and be only used by smart component
interface ISmartOwnProps {}

export type ISmartState = ISmartOwnState & ISmartOwnStateToDummyProps;

// State to be defined and used only inside smart component (i.e., to calculate other internal states and/or dummy props)
interface ISmartOwnState {}

// Smart state to be passed to dummy through its props
interface ISmartOwnStateToDummyProps {}

/**
 * ---------------------------------
 *  Dummy Component types
 * ---------------------------------
 */

export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & ISharedExternalProps & IHandlers;

interface IDummyOwnProps {}

/**
 * ---------------------------------
 * Types for event handlings
 * ---------------------------------
 */
export interface IHandlers {}
