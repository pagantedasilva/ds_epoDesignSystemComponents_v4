import {
    DataTableCellClickEventParams,
    DataTableColumnResizerClickParams,
    DataTableEditingRows,
    DataTableRowEditParams,
    DataTableSelectParams,
    DataTableUnselectParams
} from 'primereact/datatable';
import { PaginatorTemplate } from '../Paginator/types';

type SortOrderType = 1 | 0 | -1 | undefined | null;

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

type MultiSortMetaType = SortMeta[] | undefined | null;

interface SortMeta {
  field: string;
  order: SortOrderType;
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
}

interface SortParams {
  sortField: string;
  sortOrder: SortOrderType;
  multiSortMeta: MultiSortMetaType;
}

interface RowEventParams extends EventParams {
  index: number;
}

interface RowClickEventParams extends Omit<RowEventParams, 'originalEvent'> {
  originalEvent: React.MouseEvent<HTMLElement>;
}

interface SelectParams {
  originalEvent: React.SyntheticEvent;
  data: any;
  type: string;
}

interface ColReorderParams {
  originalEvent: React.DragEvent<HTMLElement>;
  dragIndex: number;
  dropIndex: number;
  columns: React.ReactElement;
}

interface RowReorderParams {
  originalEvent: React.DragEvent<HTMLElement>;
  value: any;
  dragIndex: number;
  dropIndex: number;
}
export interface ISmartState {}

// Dummy and Smart shared props
export interface ISharedOwnProps {
  stripped?: boolean;
  bordered?: boolean;
  columns?: { field: string; header: string }[];
  hideColumns?: 'header' | 'footer';
  children?: any;
  size?: 'mini' | 'compact' | 'default' | 'large';
  justifyCenterHeader?: boolean;
  /**
   * Defines the header sorting icons hiding mode, valid values are "true" and "false".
   * @defaultValue false
   */
  sortingIconHide?: boolean;
  /**
   * Unique identifier for test purposes.
   */
  testId?: string;
}

export interface ISharedExternalProps {
  /**
   * Unique identifier of the element.
   */
  id?: string;
  /**
   * An array of objects to display.
   */
  value?: any[];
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
   * 	Style class of the component.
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
   * 	When specified as true, enables the pagination.
   */
  paginator?: boolean;
  /**
   * Number of page links to display.
   */
  pageLinkSize?: number;
  /**
   * Array of integer values to display inside rows per page dropdown.
   */
  rowsPerPageOptions?: number[];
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
  sortOrder?: 1 | 0 | -1 | null;
  /**
   * An array of SortMeta objects to sort the data by default in multiple sort mode.
   */
  multiSortMeta?: any[];
  /**
   * Defines whether sorting works on single column or on multiple columns.
   */
  sortMode?: 'multiple' | 'single';
  /**
   * Default sort order of an unsorted column.
   */
  defaultSortOrder?: 0 | 1 | -1 | null;
  /**
   * When enabled, columns can have an un-sorted state.
   */
  removableSort?: boolean;
  /**
   * Text to display when there is no data.
   */
  emptyMessage?: any;
  /**
   * Specifies the selection mode, valid values are "single" and "multiple".
   */
  selectionMode?: 'multiple' | 'single' | 'checkbox' | 'radiobutton';
  /**
   * Selected row in single mode or an array of values in multiple mode.
   */
  selection?: any;
  /**
   * Selected row in single mode or an array of values in multiple mode.
   */
  contextMenuSelection?: any;
  /**
   * Algorithm to define if a row is selected, valid values are "equals" that compares by reference and "deepEquals" that compares all fields.
   */
  compareSelectionBy?: 'deepEquals' | 'equals';
  /**
   * A property to uniquely identify a record in data.
   */
  dataKey?: string;
  /**
   * Defines whether metaKey is required or not for the selection.
   * When true metaKey needs to be pressed to select or unselect an item and
   * when set to false selection of each item can be toggled individually. On touch enabled devices, metaKeySelection is turned off automatically.
   */
  metaKeySelection?: boolean;
  /**
   * ColumnGroup component for header.
   */
  headerColumnGroup?: any;
  /**
   * ColumnGroup component for footer.
   */
  footerColumnGroup?: any;
  /**
   * ColumnGroup component for header of frozen columns.
   */
  frozenHeaderColumnGroup?: any;
  /**
   * ColumnGroup component for footer of frozen columns.
   */
  frozenFooterColumnGroup?: any;
  /**
   * Function that receives the row data as the parameter and returns the expanded row content.
   */
  rowExpansionTemplate?(data: any): JSX.Element | undefined;
  /**
   * A collection of rows or a map object row data keys that are expanded.
   */
  expandedRows?: any[];
  /**
   * Defines if the columns should be stacked in smaller screens.
   */
  responsive?: boolean;
  /**
   * When enabled, columns can be resized using drag and drop.
   */
  resizableColumns?: boolean;
  /**
   * Defines whether the overall table width should change on column resize, valid values are "fit" and "expand".
   */
  columnResizeMode?: 'fit' | 'expand';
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
  globalFilter?: any;
  /**
   * Locale to use in filtering. The default locale is the host environment's current locale.
   */
  filterLocale?: string;
  /**
   * When specified, enables horizontal and/or vertical scrolling.
   */
  scrollable?: boolean;
  /**
   * Height of the scroll viewport.
   */
  scrollHeight?: string;
  /**
   * 	Whether the data should be loaded on demand during scroll.
   */
  virtualScroll?: boolean;
  /**
   * Delay in virtual scroll before doing a call to lazy load.
   */
  virtualScrollDelay?: number;
  /**
   * Height of a row to use in calculations of virtual scrolling.
   */
  virtualRowHeight?: number;
  /**
   * Width of the frozen part in scrollable DataTable.
   */
  frozenWidth?: string;
  /**
   * Items of the frozen part in scrollable DataTable.
   */
  frozenValue?: any[];
  /**
   * Character to use as the csv separator.
   */
  csvSeparator?: string;
  /**
   * Name of the exported file.
   */
  exportFilename?: string;
  /**
   * Defines the row grouping mode, valid values are "subheader" and "rowgroup".
   */
  rowGroupMode?: string;
  /**
   * Whether the cell widths scale according to their content or not.
   */
  autoLayout?: boolean;
  /**
   * Function that takes the row data and returns an object in "{'styleclass' : condition}" format to define a classname for a particular now.
   */
  rowClassName?(rowData: any): object;
  /**
   * Function to provide the content of row group header.
   */
  rowGroupHeaderTemplate?(data: any, index: number): React.ReactNode | undefined;
  /**
   * Function to provide the content of row group footer.
   */
  rowGroupFooterTemplate?(data: any, index: number): React.ReactNode | undefined;
  /**
   * Displays a loader to indicate data load is in progress.
   */
  loading?: boolean;
  /**
   * The icon to show while indicating data load is in progress.
   */
  loadingIcon?: string;
  /**
   * 	Index of the element in tabbing order.
   */
  tabIndex?: number;
  /**
   * Unique identifier of a stateful table to use in state storage.
   */
  stateKey?: string;
  /**
   * Defines where a stateful table keeps its state, valid values are "session" for sessionStorage, "local" for localStorage and "custom".
   */
  stateStorage?: 'custom' | 'local' | 'session';
  /**
   * Defines editing mode, options are "cell" and "row".
   */
  editMode?: string;
  /**
   * A function to implement custom export. Need to return string value.
   * event.data: Field data.
   * event.rows: Column field.
   */
  exportFunction?(e: { data: any; field: string }): any;
  /**
   * Makes row groups toggleable, default is false.
   */
  expandableRowGroups?: boolean;
  /**
   * Used for row grouping
   */
  groupField?: string;
  /**
   * When enabled, background of the rows change on hover..
   */
  rowHover?: boolean;
  /**
   * Function that returns a boolean by passing the row data to decide if the radio or checkbox should be displayed per row.
   */
  showSelectionElement?(e: { data: any }): boolean;
  /**
   * Function that returns a boolean by passing the row data to decide if the row reorder element should be displayed per row.
   */
  showReorderElement?(e: { data: any }): boolean;
  /**
   * Callback to invoke when all rows are selected using the header checkbox.
   */
  onAllRowsSelect?(e: DataTableSelectParams): void;
  /**
   * Callback to invoke when selection changes.
   */
  onSelectionChange?(e: { originalEvent: React.SyntheticEvent; value: any }): void;
  /**
   * Callback to invoke when a row selected with right click.
   */
  onContextMenuSelectionChange?(e: { originalEvent: React.SyntheticEvent; value: any }): void;
  /**
   * Callback to invoke when a row is toggled or collapsed.
   */
  onRowToggle?(e: { data: any[] }): void;
  /**
   * Callback to invoke when a column is resized.
   */
  onColumnResizeEnd?(e: { element: HTMLElement; delta: number }): void;
  /**
   * Callback to invoke on sort.
   */
  onSort?(e: SortParams): void;
  /**
   * Callback to invoke on filtering.
   */
  onFilter?(e: { filters: any }): void;
  /**
   * Callback to invoke during virtual scrolling.
   */
  onVirtualScroll?(e: { first: number; rows: number }): void;
  /**
   * Callback to invoke when a row is clicked.
   */
  onRowClick?(e: RowClickEventParams): void;
  /**
   * Callback to invoke when a row is double clicked.
   */
  onRowDoubleClick?(e: RowClickEventParams): void;
  /**
   * Callback to invoke when a row is selected.
   */
  onRowSelect?(e: SelectParams): void;
  /**
   * Callback to invoke when a row is unselected.
   */
  onRowUnselect?(e: SelectParams): void;
  /**
   * Callback to invoke when a row is expanded.
   */
  onRowExpand?(e: EventParams): void;
  /**
   * Callback to invoke when a row is collapsed.
   */
  onRowCollapse?(e: EventParams): void;
  /**
   * Callback to invoke when a context menu is clicked.
   */
  onContextMenu?(e: EventParams): void;
  /**
   * Callback to invoke when a column is reordered.
   */
  onColReorder?(e: ColReorderParams): void;
  /**
   * Callback to invoke when a row is reordered.
   */
  onRowReorder?(e: RowReorderParams): void;
  /**
   * Callback to invoke after filtering and sorting to pass the rendered value.
   */
  onValueChange?(value: any[]): void;
  /**
   * Callback to invoke to validate the editing row when the save icon is clicked on row editing mode.
   */
  rowEditorValidator?(rowData: any): boolean;
  /**
   * Callback to invoke when the editing icon is clicked on row editing mode.
   */
  onRowEditInit?(e: EventParams): void;
  /**
   * Callback to invoke when the save icon is clicked on row editing mode.
   */
  onRowEditSave?(e: EventParams): void;
  /**
   * Callback to invoke when the cancel icon is clicked on row editing mode.
   */
  onRowEditCancel?(e: RowEventParams): void;
  /**
   * A function to implement custom saveState with stateStorage="custom".
   * state: the object to be stored.
   */
  customSaveState?(state: any): void;
  /**
   * A function to implement custom restoreState with stateStorage="custom". Need to return state object.
   */
  customRestoreState?(): any;
  /**
   * Callback to invoke table state is saved.
   */
  onStateSave?(state: any): void;
  /**
   * Callback to invoke table state is restored.
   */
  onStateRestore?(state: any): void;
  /**
   *
   */
  forwardedRef?: any;
  /**
   *
   */
  verticalHeaderAlignment?: 'top' | 'middle' | 'bottom';
  /**
   *
   */
  verticalCellAligment?: 'top' | 'middle' | 'bottom';
  /**
   *
   */
  paginatorPosition?: 'top' | 'bottom' | 'both';
  /**
   *
   */
  fixedPaginator?: boolean;

  rootClassName?: any;
  rows?: number;
  totalRecords?: number;
  dragSelection?: boolean;
  cellSelection?: boolean;
  selectOnEdit?: boolean;
  filterDelay?: number;
  editingRows?: any[] | DataTableEditingRows;
  showGridlines?: boolean;
  stripedRows?: boolean;
  showRowReorderElement?(data: any): boolean | undefined | null;
  cellClassName?(data: any, options: any): any;
  onColumnResizerClick?(e: DataTableColumnResizerClickParams): void;
  onColumnResizerDoubleClick?(e: DataTableColumnResizerClickParams): void;
  onAllRowsSelect?(e: DataTableSelectParams): void;
  onAllRowsUnselect?(e: DataTableUnselectParams): void;
  onCellClick?(e: DataTableCellClickEventParams): void;
  onCellSelect?(e: DataTableSelectParams): void;
  onCellUnselect?(e: DataTableUnselectParams): void;
  onRowEditChange?(e: DataTableRowEditParams): void;
} // = DataTableProps; // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps & ISharedExternalProps;

// // Smart Component types
export type ISmartProps = ISmartOwnProps & ISharedProps;
// export type ISmartState = ISmartOwnState & ISmartOwnStateToDummyProps;

export interface ISmartOwnProps {
  // Props to pass and be only used by smart component

  /**
   * 	Template of the paginator.
   */
  paginatorTemplate?: PaginatorTemplate;
  /**
   * Number of rows to display per page.
   */
  rowsPerPage?: number;
  /**
   * Whether to show it even there is only one page.
   */
  alwaysShowPaginator?: boolean;
}

// interface ISmartOwnState {} // State to be defined and used only inside smart component (i.e., to calculate other internal states and/or dummy props)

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
  paginatorTemplate?: PaginatorTemplate;
  /**
   * Number of rows to display per page.
   */
  rows?: number;
  /**
   * Index of the first row to be displayed.
   */
  first?: number;
  /**
   * Template of the current page report element. Available placeholders are {currentPage},{totalPages},{rows},{first},{last} and {totalRecords}
   */
  currentPageReportTemplate?: string;
  /**
   * Callback to invoke on pagination.
   */
  onPage?(e: { first: number; rows: number }): void;
  /**
   * Callback to invoke when all rows are selected using the header checkbox.
   */
  onAllRowsSelect?(e: DataTableSelectParams): void;
}

// // Types for event handlings
export interface IHandlers {
  // onChangeHandler: SelectProps['onChange'];
}
