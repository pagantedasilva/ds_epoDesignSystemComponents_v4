import { PaginatorTemplate } from '../Paginator/types';
import { PaginatorTemplate as PrimePaginatorTemplate } from 'primereact/paginator';

import TreeNode from 'primereact/treenode';
import { TreeTableSelectionParams, TreeTableSelectionKeys } from 'primereact/treetable';

export type PaginatorPositionType = 'top' | 'bottom' | 'both';

type SortModeType = 'single' | 'multiple';

export type SortOrderType = 1 | 0 | -1 | undefined | null;

type MultiSortMetaType = SortMeta[] | undefined | null;

type SelectionModeType = 'single' | 'multiple' | 'checkbox';

type ColumnResizeModeType = 'fit' | 'expand';

type FilterMatchModeType =
  | 'startsWith'
  | 'contains'
  | 'endsWith'
  | 'equals'
  | 'notEquals'
  | 'in'
  | 'lt'
  | 'lte'
  | 'gt'
  | 'gte'
  | 'custom';

type GlobalFilterType = string | undefined | null;

export type ExpandedKeysType = {
  [key: string]: boolean;
};

interface SortMeta {
  sortField: string;
  sortOrder: SortOrderType;
}

interface FilterMetaData {
  value: any;
  matchMode: FilterMatchModeType;
}

interface FilterMeta {
  [key: string]: FilterMetaData;
}

interface EventParams {
  originalEvent: React.SyntheticEvent;
  node: TreeNode;
}

interface ToggleParams {
  originalEvent: React.SyntheticEvent;
  value: ExpandedKeysType;
}

interface PageParams {
  first: number;
  rows: number;
}

interface SortParams {
  sortField: string;
  sortOrder: SortOrderType;
  multiSortMeta: MultiSortMetaType;
}

interface ColReorderParams {
  originalEvent: React.DragEvent<HTMLElement>;
  dragIndex: number;
  dropIndex: number;
  columns: React.ReactElement;
}

export interface ISmartState {}

// Dummy and Smart shared props
export interface ISharedOwnProps {
  stripped?: boolean;
  bordered?: boolean;
  size?: 'mini' | 'compact' | 'default' | 'large';
  /**
   * Defines the header sorting icons hiding mode, valid values are "true" and "false".
   * @defaultValue false
   */
  sortingIconHide?: boolean;
}

export interface ISharedExternalProps {
  /**
   * Unique identifier of the element.
   */
  id?: string;
  /**
   * An array of treenodes to display.
   */
  value?: TreeNode[];
  /**
   * Header content of the table.
   */
  header?: any;
  /**
   * Footer content of the table.
   */
  footer?: any;
  /**
   * Inline style of the component.
   */
  style?: object;
  /**
   * Style class of the component.
   */
  className?: string;
  /**
   * Inline style of the table element.
   */
  tableStyle?: object;
  /**
   * Style class of the table element.
   */
  tableClassName?: string;
  /**
   * An array of keys to represent the state of the tree expansion state in controlled mode.
   */
  expandedKeys?: ExpandedKeysType;
  /**
   * When specified as true, enables the pagination.
   */
  paginator?: boolean;
  /**
   * Whether to show it even there is only one page.
   */
  alwaysShowPaginator?: boolean;
  /**
   * Defines if data is loaded and interacted with in lazy manner.
   */
  lazy?: boolean;
  /**
   * Name of the field to sort data by default.
   */
  sortField?: string;
  /**
   * Order to sort the data by default.
   */
  sortOrder?: SortOrderType;
  /**
   * An array of SortMeta objects to sort the data by default in multiple sort mode.
   */
  multiSortMeta?: MultiSortMetaType;
  /**
   * Defines whether sorting works on single column or on multiple columns.
   */
  sortMode?: SortModeType;
  /**
   * Default sort order of an unsorted column.
   */
  defaultSortOrder?: SortOrderType;
  /**
   * TODO
   */
  removableSort?: boolean;
  /**
   * Defines the selection mode, valid values "single", "multiple", and "checkbox".
   */
  selectionMode?: SelectionModeType;
  /**
   * A single or an array of keys to control the selection state.
   */
  selectionKeys?: TreeTableSelectionKeys;
  /**
   * A single key to control the selection with the context menu.
   */
  contextMenuSelectionKey?: any;
  /**
   * Defines whether metaKey is requred or not for the selection. When true metaKey needs to be pressed to select or unselect an item and when set to false selection of each item can be toggled individually. On touch enabled devices, metaKeySelection is turned off automatically.
   */
  metaKeySelection?: boolean;
  /**
   * Whether checkbox selections propagate to ancestor nodes.
   */
  propagateSelectionUp?: boolean;
  /**
   * Whether checkbox selections propagate to descendant nodes.
   */
  propagateSelectionDown?: boolean;
  /**
   * Whether the cell widths scale according to their content or not.
   */
  autoLayout?: boolean;
  /**
   * Function that takes the row data and returns an object in "{'styleclass' : condition}" format to define a classname for a particular now.
   */
  rowClassName?(rowData: TreeNode): object;
  /**
   * Displays a loader to indicate data load is in progress.
   */
  loading?: boolean;
  /**
   * The icon to show while indicating data load is in progress.
   */
  loadingIcon?: string;
  /**
   * Index of the element in tabbing order.
   */
  tabIndex?: number;
  /**
   * When specified, enables horizontal and/or vertical scrolling.
   */
  scrollable?: boolean;
  /**
   * Height of the scroll viewport.
   */
  scrollHeight?: string;
  /**
   * When enabled, columns can be reordered using drag and drop.
   */
  reorderableColumns?: boolean;
  /**
   * An array of FilterMetadata objects to provide external filters.
   */
  filters?: FilterMeta;
  /**
   * Value of the global filter to use in filtering.
   */
  globalFilter?: GlobalFilterType;
  /**
   * Mode for filtering valid values are lenient and strict. Default is lenient.
   */
  filterMode?: 'lenient' | 'strict';
  /**
   * ColumnCroup component for header.
   */
  headerColumnGroup?: React.ReactElement;
  /**
   * ColumnCroup component for footer.
   */
  footerColumnGroup?: React.ReactElement;
  /**
   * ColumnCroup component for header of frozen columns.
   */
  frozenHeaderColumnGroup?: React.ReactElement;
  /**
   * ColumnCroup component for footer of frozen columns.
   */
  frozenFooterColumnGroup?: React.ReactElement;
  /**
   * Width of the frozen part in scrollable DataTable.
   */
  frozenWidth?: string;
  /**
   * When enabled, columns can be resized using drag and drop.
   */
  resizableColumns?: boolean;
  /**
   * Defines whether the overall table width should change on column resize, valid values are "fit" and "expand".
   */
  columnResizeMode?: ColumnResizeModeType;
  /**
   * Text to display when there is no data.
   */
  emptyMessage?: string;
  /**
   * TODO, it is a collumn property, right?
   */
  // filterLocale?: string;
  /**
   * Callback to invoke on filtering.
   */
  onFilter?(filters: FilterMeta[]): void;
  /**
   * Callback to invoke when a node is expanded.
   */
  onExpand?(e: EventParams): void;
  /**
   * Callback to invoke when a node is collapsed.
   */
  onCollapse?(e: EventParams): void;
  /**
   * Callback to invoke when a node is toggled.
   */
  onToggle?(e: ToggleParams): void;
  /**
   * Callback to invoke on sort.
   */
  onSort?(e: SortParams): void;
  /**
   * Callback to invoke when a node is selected.
   */
  onSelect?(e: EventParams): void;
  /**
   * Callback to invoke when a node is unselected.
   */
  onUnselect?(e: EventParams): void;
  /**
   * Callback to invoke when a row is clicked.
   */
  onRowClick?(e: EventParams): void;
  /**
   * Callback to invoke when selection changes.
   */
  onSelectionChange?(e: TreeTableSelectionParams): void;
  /**
   * Callback to invoke when selection changes with a context menu.
   */
  onContextMenuSelectionChange?(e: TreeTableSelectionParams): void;
  /**
   * Callback to invoke when a column is resized.
   */
  onColumnResizeEnd?: any;
  /**
   * Callback to invoke when a column is reordered.
   */
  onColReorder?(e: ColReorderParams): void;
  /**
   * Callback to invoke when a context menu is clicked.
   */
  onContextMenu?(e: EventParams): void;
  /**
   * Callback to invoke on pagination.
   */
  onPage?(e: PageParams): void;
  /**
   *
   */
  forwardedRef?: any;
  children?: React.ReactNode;
  /**
   * Unique identifier for test purposes.
   */
  testId?: string;
  /**
   * Align content into Datatree headers
   */
  verticalHeaderAlignment?: 'top' | 'middle' | 'bottom';
  /**
   * Align content into Datatree cells
   */
  verticalCellAligment?: 'top' | 'middle' | 'bottom';
} // = DataTreeProps; // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps & ISharedExternalProps;

// Smart Component types
export type ISmartProps = ISmartOwnProps & ISharedProps;
// export type ISmartState = ISmartOwnState & ISmartOwnStateToDummyProps;

export interface ISmartOwnProps {
  // Props to pass and be only used by smart component
  /**
   * Template of the paginator.
   */
  paginatorTemplate?: PaginatorTemplate;
  /**
   * Number of rows to display per page.
   */
  rowsPerPage?: number;
  rootProps?: any;
}

// export interface ISmartOwnState {} // State to be defined and used only inside smart component (i.e., to calculate other internal states and/or dummy props)

export interface ISmartOwnStateToDummyProps {
  // Smart state to be passed to dummy through its props
}

// Dummy Component types
export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & IHandlers;

export interface IDummyOwnProps {
  // Props needed only by the dummy component
  rootref?: any;
  /**
   * Template of the paginator.
   */
  paginatorTemplate?: PrimePaginatorTemplate;
  /**
   * Index of the first row to be displayed.
   */
  first?: number;
  /**
   * Number of rows to display per page.
   */
  rows?: number;
  /**
   * Number of total records, defaults to length of value when not defined.
   */
  totalRecords?: number;

  /**
   * Position of the paginator, options are "top","bottom" or "both".
   */
  paginatorPosition?: PaginatorPositionType;
  /**
   * TODO
   */
  paginatorDropdownAppendTo?: HTMLElement;
  /**
   * Array of integer values to display inside rows per page dropdown.
   */
  rowsPerPageOptions?: number[];
  /**
   * Template of the current page report element. Available placeholders are {currentPage},{totalPages},{rows},{first},{last} and {totalRecords}
   */
  currentPageReportTemplate?: string;
}

// Types for event handlings
export interface IHandlers {
  // onChangeHandler: SelectProps['onChange'];
}
