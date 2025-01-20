import React, { ReactNode } from 'react';

import { ButtonProps } from 'baseui/button';
import { ProjectData } from '../AppSwitcher/types';
import { TETHER_PLACEMENT } from '../Tooltip/types';

export type TIconSource = 'SVG' | 'ICON' | 'BASE64';

export type TSize = 'default' | 'compact';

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
  sidebarToggleClassName?: string;
  /**
   * Event called when user clicks on
   */
  onClickSidebarToggle?: (value) => void;
  /**
   * Used for accessibility labels
   */
  sidebarState?: boolean;
  /**
   * Sidebar tooltip as object. Has open and closed attributes
   */
  sidebarTooltipButton?: {
    open: string;
    closed: string;
  };
}

export enum ActiveSideCanvas {
  SETTINGS = 'settings',
  HELP = 'help',
  APP_SWITCHER = 'app switcher',
  KS = 'keyboard shortcuts',
  SECOND_WINDOW = '2nd window',
  NONE = 'none',
}

export interface IActiveCanvas {
  activeSideCanvas: ActiveSideCanvas;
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
   */
  type?: string;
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
   * Button is active when a drawer is clicked or it can be return false
   */
  isActive?: () => boolean;
  /**
   * Matomo tracking id
   */
  matomoId?: string;
  /**
   * Data Matomo tracking id
   */
  dataMatomoId?: string;
}

export interface IUtilities {
  /**
   * Component sizes
   */
  size?: TSize;
  /**
   * Enable app switcher icon
   */
  enableAppSwitcher?: boolean;
  /**
   * Callback called when click is trigger on app switcher icon
   */
  onClickEnableAppSwitcher?: (event) => void;
  /**
   * Enable settigns icon
   */
  enableSettings?: boolean;
  /**
   * Callback called when click is trigger on settings icon
   */
  onClickEnableSettings?: (event) => void;
  /**
   * Enable help icon
   */
  enableHelp?: boolean;
  /**
   * Callback called when click is trigger on help icon
   */
  onClickEnableHelp?: (event) => void;
  /**
   * Enable 2nd window icon
   */
  enable2ndWindow?: boolean;
  /**
   * Callback called when click is trigger on 2ndWindow icon
   */
  onClickEnable2ndWindow?: (event) => void;
  /**
   * Classname for utility container of the header
   */
  utilitiesContainerClassName?: string;
  /**
   * List array of additional icons user might need in header utilities section
   */
  extraUtilityActions?: IUtilityButtonType[];
}

// Dummy and Smart shared props
interface IHeaderNeutralProps {
  /**
   * Defines the background color of the header
   */
  backgroundColor?: string;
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
   * Enables drag and drop on app switcher / global navigation
   */
  isAppSwitcherDraggable?: boolean;
  /**
   * Allows custom applications to header's AppSwitcher
   */
  appSwitcherApplications?: ProjectData[];
  /**
   * Name of the key for LocalStorage
   */
  appSwitcherLocalStorageKey?: string;
  /**
   * Map of icons to display in applications
   * Add this map if the icon for your applications is not within the DS
   */
  appSwitcherIconography?: Record<string, string>;
  /**
   * Enables LocalStorage persistance
   */
  appSwitcherHasLocalStoragePersistency?: boolean;
  /**
   * Triggers when app switcher / global navigation changes the state
   */
  onUserStateChange?: (projectData: ProjectData[]) => any;
  /**
   * Title displayed in settings drawer container
   */
  settingsTitle?: string;
  /**
   * Settings container - ReactNode
   */
  settingsContainer?: ReactNode;
  /**
   * Title displayed in help drawer container
   */
  helpTitle?: string;
  /**
   * Help container - ReactNode
   */
  helpContainer?: ReactNode;
  /**
   * Title displayed in app switcher drawer container
   */
  appSwitcherTitle?: string;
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
