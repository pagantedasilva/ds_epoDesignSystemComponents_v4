import { ReactNode } from 'react';

/**
 * ---------------------------------
 * Dummy and Smart shared props
 * ----------------------------------
 */
interface ISharedOwnProps {
  // Custom props shared between smart and dummy
  /**
   * List of events to display in the history
   */
  events: HistoryEvent[];
  /**
   * Time of access in unix time or as a Date
   */
  accessTime: number | Date;
  /**
   * Function to execute when sorting
   */
  onSortOrder: (sortOrder: SortOrder) => void;
  /**
   * Initial sort direction
   */
  sortOrderDirection: SortOrder;
  /**
   * Function to execute when changing display mode
   */
  onDisplayMode: (mode: HistoryMode) => void;
  /**
   * Initial display mode
   */
  displayMode: HistoryMode;
  /**
   * Initial expansion mode
   */
  expanded: boolean;
  /**
   * Function to execute when changing expanded state
   */
  onToggle: () => void;
  /**
   * Title of the history 'Previous actions' by default
   */
  historyTitle?: string;
  /**
   * The action status details of the 'Previous actions'
   */
  actionStatusDetails?: any;
  /**
   * Adding new custom action components 'Previous actions'
   */
  customActionComponents?: CustomActionComponents;
  /**
   * Renders a new component inside the 'Previous actions' body
   */
  enhancedHistoryBody?: EnhancedHistoryBodyType;
  /**
   * Hides the list / grid button group
   */
  hideMultipleViews?: boolean;
}

type ISharedExternalProps = {}; // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps;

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

/**
 * Possible display modes for the History component
 */
export type HistoryMode = 'list' | 'grid';

/**
 * Possible sort orders for the History component
 */
export type SortOrder = 'asc' | 'desc';

export interface HistorySort {
  onSortOrder: (sortDirection: SortOrder) => void;
  sortOrderDirection: SortOrder;
}

/**
 * TODO: Review entry data
 */
export interface HistoryEvent {
  status?: 'primary' | 'secondary' | 'outline';
  colour?: string;
  latest?: boolean;
  viewed: Date;
  id: string;
  date: Date;
  role: string;
  note: string;
  type: string;
  icon: string;
  name: string;
  mode?: HistoryMode;
  sort?: SortOrder;
  dissenting?: boolean | null | undefined;
  isCurrentUser?: boolean | null | undefined;
  action?: string | null | undefined;
  taskKey?: string | null | undefined;
  actionStatusDetails?: any;
  customActionComponents?: CustomActionComponents;
  actionData?: any;
  enhancedHistoryBody?: EnhancedHistoryBodyType;
  enhancedHistoryBodyProps?: any;
}

export interface HistoryProps extends HistorySort {
  events: HistoryEvent[];
  expanded: boolean;
  onToggle: () => void;
  onDisplayMode?: (mode: HistoryMode) => void;
  displayMode?: HistoryMode;
  accessTime: number;
  historyTitle?: string;
  actionStatusDetails?: any;
  customActionComponents?: CustomActionComponents;
  enhancedHistoryBody?: EnhancedHistoryBodyType;
  hideMultipleViews?: boolean;
}

export interface HistoryActions extends HistorySort {
  className?: string;
  onChange: (mode: HistoryMode) => void;
  onToggle: () => void;
  mode: HistoryMode;
  isHistoryExpanded: boolean;
  hideMultipleViews: boolean;
}

export interface CustomActionComponents {
  [key: string]: ReactNode;
}

export type EnhancedHistoryBodyType = React.ReactNode;
