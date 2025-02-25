export type TPinMode = { default: boolean } | false | undefined;

/**
 * ---------------------------------
 * Dummy and Smart shared props
 * ----------------------------------
 */
interface ISharedOwnProps {
  /**
   * Is open by default
   */
  defaultIsExpanded?: boolean;
  /**
   * Sets the index of the default size from containerSizes array
   */
  defaultSizeIndex?: number;
  /**
   * Customisable sizes of the container. Default values are 400, 800, 1200 (in pixels)
   */
  containerSizes?: number[];
  /**
   * Display pin button
   */
  pinable?: boolean;
  /**
   * Display pin mode and it has a default value as object
   */
  pinMode?: TPinMode;
  /**
   * Display close button
   */
  closeable?: boolean;
  /**
   * Minimum width in pixels for overlay
   */
  minimumOverlayWidth?: number;
  /**
   * Minimum width in pixels for overlay
   */
  initialOverlayWidth?: number;
  /**
   * Styles applied for header of the overlay
   */
  headerStyle?: any;
  /**
   * Styles applied for body of the overlay (rendered children)
   */
  bodyStyle?: any;
  /**
   * Styles applied for container of the overlay (inside the body)
   */
  overlayContainerStyle?: any;
  /**
   * Callback for close event
   */
  onClose?: (event: {
    isOpen: boolean &
      (React.MouseEvent<HTMLButtonElement, MouseEvent> | React.MouseEvent<HTMLButtonElement, MouseEvent>);
  }) => void;
  /**
   * Callback for pin mode change event
   */
  onPinModeChanged?: (
    event: React.MouseEvent<HTMLButtonElement, MouseEvent> | React.MouseEvent<HTMLButtonElement, MouseEvent>,
    isPinned: boolean
  ) => void;
  /**
   * Callback for sizing change event
   */
  onSizeChanged?: (
    event: React.MouseEvent<HTMLButtonElement, MouseEvent> | React.MouseEvent<HTMLButtonElement, MouseEvent>,
    selectedIndex: Number
  ) => void;
  /**
   * Callback for overlay width change event
   */
  onWidthChanged?: (width: number) => void;
  /**
   * Callback for overlay width change event
   */
  onClickOutside?: () => void;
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
