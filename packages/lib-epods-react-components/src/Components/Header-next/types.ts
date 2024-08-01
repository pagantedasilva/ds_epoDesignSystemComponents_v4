import { ReactNode } from 'react';
import { KeyboardShortcutDefinition } from '../../Lib/KeyboardShortcuts';
import { ProjectData } from '../AppSwitcher/types';

export interface UserData {
  /**
   * Unique identifier of a logged-in user
   */
  userId: string;
  /**
   * Public name of the user
   */
  userName: string;
  /**
   * Apps and/or projects (Not favorite)
   */
  projects: ProjectData[];
}

export type LanguageItemType = {
  label: string;
  className: string;
  iconBefore: string;
  ariaLabel: string;
  shortLanguage: string;
};

export type ActiveDrawerType = {
  keyboardShortcuts: boolean;
  settings: boolean;
  help: boolean;
  userProfile: boolean;
  globalNavigation: boolean;
};

export type TTooltipButton = {
  icon: string;
  tooltip: string;
  ariaLabel?: string;
  testId?: string;
  keyboardShortcut?: boolean;
  onClickTooltipButton?: (event: any) => any;
};

export type LeftContainerHeaderType = {
  /**
   * Defines if the hamburger menu should be shown
   */
  hamburgerMenu?: boolean;
  /**
   * Defines if the corporate EPO logo should be shown
   */
  epoLogo?: boolean;
  /**
   * Defines the Neutral Logo as ReactNode
   */
  neutralLogo?: ReactNode;
  /**
   * Defines the brand name as string
   */
  productName?: string;
  /**
   * Defines the left side of the brand area (e.g. navigation)
   */
  leftLayout?: ReactNode;
  /**
   * Defines the size of the header
   */
  reposiveWidth?: number;
  containerWidth?: number;
  /**
   * Defines logo source path
   */
  epoLogoSrcPath?: string;
  /**
   * Defines logo target URL
   */
  epoLogoTargetUrl?: string;
  /**
   * Defines the onClick event for EPO the hamburger menu
   */
  onHamburgerMenu?: (event: MouseEvent) => void;
  /**
   * Defines the onClick event for EPO logo
   */
  onClickEpoLogo?: (event: MouseEvent) => void;
  /**
   * Defines the onClick event for the product name
   */
  onClickProductName?: (event: MouseEvent) => void;
  /**
   *
   */
  size?: 'default' | 'compact';
};

export type RightContainerHeaderType = {
  /**
   * Defines if the search should be shown
   */
  search?: boolean;
  /**
   * Defines onKeyDown event for search
   */
  onSearchType?: (event: React.KeyboardEvent<HTMLInputElement>) => void;
  /**
   * Defines an array of Utilities
   */
  customUtilities?: Utility[];
  /**
   * Defines if the search button should be shown
   */
  searchButton?: boolean;
  /**
   * Defines the onClick event for the search button
   */
  onClickSearchButton?: (event: MouseEvent) => void;
  /**
   * Defines if the connectivity status button should be shown
   */
  connectivityStatus?: boolean;
  /**
   * Defines the onClick event for the connectivity status button
   */
  onClickConnectivityStatus?: (event: MouseEvent) => void;
  /**
   * Defines if the language selectorshould be shown
   */
  languageSelector?: boolean;
  /**
   * Defines the onClick event for the language selector button
   */
  onClickLanguageSelector?: (event: MouseEvent) => void;
  /**
   * Defines if the voice command button should be shown
   */
  voiceCommand?: boolean;
  /**
   * Defines the onClick event for the voice command button
   */
  onClickVoiceCommand?: (event: MouseEvent) => void;
  /**
   * Defines if the theme switcher should be shown
   */
  themeSwitch?: boolean;
  /**
   * Defines event for theme switch
   */
  onThemeSwitch?: (event: MouseEvent) => void;
  /**
   * Defines if the second window button should be shown
   */
  secondWindow?: boolean;
  /**
   * Defines the onClick event for the second window button
   */
  onClickSecondWindow?: (event: MouseEvent) => void;
  /**
   * Defines if the keyboard shortcut should be shown
   */
  keyboardShortcut?: boolean;
  /**
   * Defines event for keyboard shortcut
   */
  onClickKeyboardShortcut?: (event: MouseEvent) => void;
  /**
   * Defines if the settings button should be shown
   */
  settings?: boolean;
  /**
   * Defines the onClick event for the settings button
   */
  onClickSettings?: (event: MouseEvent) => void;
  /**
   * Defines if the help button should be shown
   */
  help?: boolean;
  /**
   * Defines the onClick event for the help button
   */
  onClickHelp?: (event: MouseEvent) => void;
  /**
   * Defines if the global navigation button should be shown
   */
  globalNavigation?: boolean;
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
   * Enables LocalStorage persistance
   */
  appSwitcherHasLocalStoragePersistency?: boolean;
  /**
   * Map of icons to display in applications
   * Add this map if the icon for your applications is not within the DS
   */
  appSwitcherIconography?: Record<string, string>;
  /**
   * Triggers when app switcher / global navigation changes the state
   */
  onUserStateChange?: (projectData: ProjectData[]) => any;
  /**
   * Defines the onClick event for the global navigation button
   */
  onClickGlobalNavigation?: (event: MouseEvent) => void;
  /**
   * Defines if the username for the avatar
   */
  username?: string;
  /**
   * Defines event for avatar click
   */
  onClickAvatar?: (event: MouseEvent) => void;
  /**
   * Defines the right side of the utilities (e.g. search, action bar, alerts, user profile)
   */
  rightLayout?: ReactNode;
  /**
   * Displays shortcuts in the shortcuts drawer. Used only when keyboardShortcuts prop is true.
   */
  shortcuts?: KeyboardShortcutDefinition[];
  /**
   * Callback called to open/close settings
   */
  handleSettingsClick?: () => void;
  /**
   * Callback called to open/close shortcuts
   */
  handleShortcutsClick?: () => void;
  /**
   * Callback called to open/close help
   */
  handleHelpClick?: () => void;
  /**
   * Callback called to open/close global navigation
   */
  handleGlobalNavigationClick?: () => void;
};

// Dummy and Smart shared props
export interface IRestOwnProps {
  /**
   * Defines the zIndex of the header (e.g. drawer use case)
   */
  zIndex?: number;
  /**
   * Defines the background color of the header
   */
  backgroundColor?: string;
  /**
   * Defines the additional class namea of the header
   */
  className?: string;
  /**
   * Defines the id of a logged user
   */
  loggedInUser?: UserData;
}

export type ActiveKeyDrawerType = {
  setActiveKey?: (arg: string) => void;
};

export enum ActiveSideCanvas {
  SETTINGS = 'settings',
  HELP = 'help',
  APP_SWITCHER = 'app switcher',
  KS = 'keyboard shortcuts',
  NONE = 'none',
}

export type ISharedOwnProps = LeftContainerHeaderType & RightContainerHeaderType & IRestOwnProps;

/**
 * ---------------------------------
 * Smart Component types
 * ---------------------------------
 */
type ISharedExternalProps = Omit<React.ComponentProps<'header'>, 'ref'>;

// Props to pass and be only used by smart component
export type ISmartProps = ISmartCustomProps & ISharedExternalProps;
export type ISmartCustomProps = ISharedOwnProps;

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
export type IDummyProps = ISharedOwnProps & ISmartOwnStateToDummyProps & IHandlers & ISharedExternalProps;

// interface IDummyOwnProps = {}

/**
 * ---------------------------------
 * Types for event handlings
 * ---------------------------------
 */
export interface IHandlers {
  // onChangeHandler: SelectProps['onChange'];
}

interface Utility {
  tooltip?: string;
  content: ReactNode;
  shortcut?: string;
}
