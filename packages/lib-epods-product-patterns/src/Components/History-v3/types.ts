import { ReactNode } from 'react';

/**
 * ---------------------------------
 * Dummy and Smart shared props
 * ----------------------------------
 */
interface ISharedOwnProps {
  // Custom props shared between smart and dummy
  /**
   * List of current actions and previous actions to display in the history
   */
  history: HistoryEvents[];
  /**
   * Time of access in unix time or as a Date
   */
  accessTime: number | Date;
  /**
   * Function to execute when sorting
   */
  onSortOrder: (sortOrder: SortOrder) => void;
  /**
   * Function to execute when expanding
   */
  onExpandCollapseState?: (expand: ExpandCollapseState) => void;
  /**
   * Initial sort direction
   */
  sortOrderDirection: SortOrder;
  /**
   * Initial expand state
   */
  expandCollapseState?: ExpandCollapseState;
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
   * Prop to indicate loading state
   */
  isLoading: boolean;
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

export interface HistoryEvent {
  id: string;
  type: string;
  author: any;
  creationTime: Date | string | number;
  comment: string;
  dissenting?: boolean | null | undefined;
  isGeneratedBySystem?: boolean | null | undefined;
  action?: string | null | undefined;
  taskKey?: string | null | undefined;
  sort?: SortOrder;
  viewed?: Date;
  isCurrentUser?: boolean | null | undefined;
  actionStatusDetails?: any;
  customActionComponents?: CustomActionComponents;
  customRoleComponents?: CustomRoleComponents;
  roleAllocationData?: any; //any custom data can be provided by project
  roleAllocationKey?: string;
  actionData?: any;
  enhancedHistoryBody?: EnhancedHistoryBodyType;
  enhancedHistoryBodyProps?: any;
}

export interface HistoryProps extends HistorySort, HistoryExpand {
  historyEvents: HistoryEvents[];
  expanded: boolean;
  onToggle: () => void;
  accessTime: number;
  historyTitle?: string;
  actionStatusDetails?: any;
  customActionComponents?: CustomActionComponents;
  customRoleComponents?: CustomRoleComponents;
  enhancedHistoryBody?: EnhancedHistoryBodyType;
  isLoading: boolean;
}

export interface HistoryEvents {
  phase: string | null;
  totalCount: number;
  currentAction?: HistoryAction | null;
  pastActions: HistoryAction[];
}

export interface HistoryAction {
  id: string;
  processName: string;
  phase: string | null;
  entryDate: string | number;
  entryList: HistoryEvent[];
}

export interface HistoryHeaderActions extends HistorySort, HistoryExpand {
  className?: string;
  onToggle: () => void;
  isHistoryExpanded: boolean;
  onExpandCollapseAll?: (expand: boolean) => void;
  resetExpandCollapse: boolean;
  isLoading: boolean;
}

export type SortOrder = 'asc' | 'desc';
export type ExpandCollapseState = 'expand' | 'collapse' | undefined;

export interface HistorySort {
  onSortOrder: (sortDirection: SortOrder) => void;
  sortOrderDirection: SortOrder;
}

export interface HistoryExpand {
  onExpandCollapseState?: (expand: ExpandCollapseState) => void;
  expandCollapseState?: ExpandCollapseState;
}

export interface CustomActionComponents {
  [key: string]: ReactNode;
}

export type CustomRoleComponents = {
  [key: string]: ReactNode;
};

export type EnhancedHistoryBodyType = React.ReactNode;
