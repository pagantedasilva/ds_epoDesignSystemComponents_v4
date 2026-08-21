import React, { ReactNode } from 'react';

import { ButtonProps } from 'baseui/button';
import { ISharedOwnProps as ISideCanvasProps } from '../SideCanvas/types';
import { TETHER_PLACEMENT } from '../Tooltip/types';

export type TSize = 'default' | 'compact';

export type UtilityButtonsKeys = Extract<
  ActiveSideCanvas,
  | ActiveSideCanvas.HELP
  | ActiveSideCanvas.SECOND_WINDOW
  | ActiveSideCanvas.SETTINGS
  | ActiveSideCanvas.APP_SWITCHER
  | ActiveSideCanvas.AI
>;

export type UtilitySideCanvasKeys = Extract<
  ActiveSideCanvas,
  ActiveSideCanvas.HELP | ActiveSideCanvas.SETTINGS | ActiveSideCanvas.APP_SWITCHER | ActiveSideCanvas.AI
>;

export interface ISidebarToggle {
  /**
   * Enables the sidebar
   */
  toggleSidebar?: boolean;
  /**
   * Size
   */
  size?: TSize;
  /**
   * Classname of the sidebar icon
   */
  sidebarIconToggleClassName?: string;
  /**
   * Event called when user clicks on sidebar button
   */
  onClickSidebarToggle?: (value) => void;
  /**
   * Event called when user touches the screen on sidebar button
   */
  onTouchStartSidebarToggle?: (value) => void;
  /**
   * Sidebar default state. May be open by default (e.g. page is loaded)
   * Default false
   */
  sidebarIsOpen?: boolean;
  /**
   * Sidebar tooltip as object. Has open and closed attributes
   */
  sidebarButton?: {
    tooltip?: {
      open: string;
      close: string;
    };
    icon?: {
      open: string;
      close: string;
    };
  };
}

export enum ActiveSideCanvas {
  SETTINGS = 'settings',
  HELP = 'help',
  APP_SWITCHER = 'appSwitcher',
  KS = 'keyboard shortcuts',
  AI = 'ai',
  SECOND_WINDOW = '2ndWindow',
  EXTERNAL = 'external',
  NONE = 'none',
}

export type TooltipType =
  | string
  | {
      /**
       * Tooltip displayed when side canvas (Help, Settings, Apps Switcher) is open
       */
      open: string;
      /**
       * Tooltip displayed when side canvas (Help, Settings, Apps Switcher) is closed
       */
      close: string;
    };

export interface IUtilityButtonProps {
  /**
   * Enables any utility accepted buttons.
   * List of embeded utilities buttons. Only help, 2ndWindow, settings, appSwitcher and ai keys are accepted.
   */
  isEnabled?: boolean;

  /**
   * When true, suppresses the default side canvas behaviour so custom behaviour
   * can be handled entirely via the onClick / onTouchStart callbacks.
   */
  disableDefaultBehavior?: boolean;

  /**
   * Sets tooltip on any utility accepted buttons.
   * List of embeded utilities buttons. Only help, 2ndWindow, settings, appSwitcher and ai keys are accepted.
   * It can be used as open and close tooltips
   * {
   *  open: 'Settings open'
   *  close: 'Settings closed'
   * }
   */
  tooltip?: TooltipType;
  /**
   * Sets matomo identification on any utility accepted buttons.
   * List of embeded utilities buttons. Only help, 2ndWindow, settings, appSwitcher and ai keys are accepted.
   */
  dataProjectMatomoId?: string;
  /**
   * Callback called when click is trigger on any utility accepted buttons.
   * List of embeded utilities buttons. Only help, 2ndWindow, settings, appSwitcher and ai keys are accepted.
   */
  onClick?: (event) => void;
  /**
   * Callback called when touch event is triggered on any utility accepted buttons.
   * List of embeded utilities buttons. Only help, 2ndWindow, settings, appSwitcher and ai keys are accepted.
   */
  onTouchStart?: (event) => void;

  /**
   * Reports whether the button's externally controlled panel is open.
   */
  isActive?: () => boolean;

  /**
   * Mapping of ActiveSideCanvas types to their corresponding button refs.
   * Used to include utility button refs in focus lock for proper focus management.
   */
  buttonRefMap?: Record<ActiveSideCanvas, React.RefObject<HTMLElement> | undefined>;
}

export interface IUtilitySideCanvasProps {
  /**
   * Title of the side canvas of any utility accepted buttons.
   * List of embeded utilities buttons. Only help, 2ndWindow, settings, appSwitcher and ai keys are accepted.
   */
  title?: string;
  /**
   * Display close button on the side canvas of any utility accepted buttons.
   * List of embeded utilities buttons. Only help, 2ndWindow, settings, appSwitcher and ai keys are accepted.
   */
  isCloseable?: boolean;
  /**
   * Container (ReactNode) of the side canvas of any utility accepted buttons.
   * List of embeded utilities buttons. Only help, 2ndWindow, settings, appSwitcher and ai keys are accepted.
   */
  container?: ((args: { close: () => void }) => React.ReactNode) | React.ReactNode;
}

export interface IDividerHeader {
  /**
   * By defult is true. Set false to remove it.
   */
  hasLeftSpacing?: boolean;
  /**
   * By defult is true. Set false to remove it.
   */
  hasRightSpacing?: boolean;
}

export interface IProductLogo {
  size?: TSize;
  /**
   * Enable product logo section
   */
  productLogo?: boolean;
  /**
   * Enable product logo section
   */
  tooltipProductLogo?: string;
  /**
   * Product logo classname
   */
  productLogoClassname?: string;
  /**
   * Render logo as ReactNode
   */
  productLogoContainer?: React.ReactNode;
  /**
   * Render logo as ReactNode
   */
  tooltipPlacement?: TETHER_PLACEMENT[keyof TETHER_PLACEMENT];
  /**
   * Shows product name as a tooltip when the viewport is less then value.
   * The prop is corelated with the product name
   * See DFR usecase storybook
   * Default value: 1280px
   */
  showProductLogoTooltipWhenViewportWidthHas?: number;
}

export interface IUtilityButtonType {
  /**
   * Label displayed in small devices
   */
  label: string;
  /**
   * Type of the utility button (values of ActiveSideCanvas enum)
   * Accepts 'settings' | 'help' | 'appSwitcher' | 'keyboard shortcuts' | '2ndWindow' | 'none' | 'external'
   *
   * @default 'none'
   */
  type: ActiveSideCanvas;
  /**
   * Icon string to be used
   */
  icon: string;
  /**
   * Click event called when icon is clicked
   *
   * @param event
   * @returns
   */
  onClickCallback?: (event) => void;
  /**
   * Touch event called when icon is touched
   *
   * @param event
   * @returns
   */
  onTouchStartCallback?: (event) => void;
  /**
   * Button is active when a drawer is clicked or it can return false
   */
  isActive?: () => boolean;
  /**
   * Data DS Matomo tracking id
   */
  dataMatomoId?: string;
  /**
   * Data Project Matomo tracking id
   */
  dataProjectMatomoId?: string;

  disableDefaultBehavior?: boolean;
  /**
   * Tooltip content for the button. Supports a plain string or an open/close object.
   * When omitted the label is used as the tooltip.
   */
  tooltip?: TooltipType;
}

export interface IUtilities {
  /**
   * Component sizes
   */
  size?: TSize;
  /**
   * Classname for utility container of the header
   */
  utilitiesContainerClassName?: string;
  /**
   * List array of additional icons user might need in header utilities section
   */
  extraUtilityActions?: IUtilityButtonType[];
  /**
   * Props of utilities buttons and side canvas.
   * List of embeded utilities buttons props. Only help, 2ndWindow, settings, appSwitcher and ai keys are accepted.
   *  @key: 'help' | '2ndWindow' | 'settings' | 'appSwitcher'
   */
  utilityConfigProps?: Partial<
    Record<
      UtilityButtonsKeys,
      {
        buttonProps?: IUtilityButtonProps;
        sideCanvasProps?: IUtilitySideCanvasProps;
      }
    >
  >;
  /**
   * Callback for changing the sidecanvas state
   */
  updateCanvasState?: (canvas: ActiveSideCanvas) => void;
}

// Dummy and Smart shared props
export interface IHeaderNeutralProps {
  /**
   * Component sizes
   */
  size?: TSize;
  /**
   * Product name
   */
  productName?: string;
  /**
   * Defines left available layout
   */
  leftLayout?: ReactNode;
  /**
   * Defines right available layout. Left side of Utilities button;
   */
  rightLayout?: ReactNode;
  /**
   * Defines classname of left available layout
   */
  leftLayoutClassname?: string;
  /**
   * Defines classname of right available layout. Left side of Utilities button;
   */
  rightLayoutClassname?: string;
  /**
   * Defines the zIndex of the header (e.g. drawer use case)
   */
  zIndex?: number;
  /**
   * Props forwarded to the internal SideCanvas instance.
   */
  sideCanvasProps?: Partial<ISideCanvasProps>;
}

export type ISharedOwnProps = IHeaderNeutralProps & IProductLogo & ISidebarToggle & IUtilities;

type ISharedExternalProps = Omit<ButtonProps, 'shape'>; // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps &
  Omit<React.ComponentPropsWithRef<'button'>, 'onFocus' | 'onBlur' | 'key' | 'translate'>;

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
export interface IHandlers {}
