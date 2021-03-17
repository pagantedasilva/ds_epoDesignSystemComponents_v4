export const TYPE = {
	select: 'select',
	search: 'search',
};

export const SIZE = {
	default: 'default',
	compact: 'compact',
	large: 'large',
};

// export interface ISmartProps {
// 	smartProp1: boolean;
// }

export interface ISmartState {}

// export interface IDummyProps {
// 	dummyProp1: ISmartProps['smartProp1'];
// 	dummyProp2: ISmartState['smartState1'];
// 	dummyProp3: boolean;
// }

// // Dummy and Smart shared props
export interface ISharedOwnProps {
	stripped?: boolean;
	greyHeader?: boolean;
	columns?: { field: string; header: string }[] | undefined;
	hideColumns?: 'header' | 'footer';
	children?: any;
	justifyCenterHeader?: boolean;
	ref?: any; // TODO: review
	headerStyle?: any; // TODO: review
	spacing?:
		| 'space-stack-xs'
		| 'space-stack-s'
		| 'space-stack-m'
		| 'space-stack-l'
		| 'space-stack-xl'
		| 'space-inline-xs'
		| 'space-inline-s'
		| 'space-inline-m'
		| 'space-inline-l'
		| 'space-inline-xl'
		| 'm-0'
		| 'm-xs'
		| 'm-s'
		| 'm-m'
		| 'm-l'
		| 'm-xl'
		| 'm-auto'
		| 'mx-0'
		| 'mx-xs'
		| 'mx-s'
		| 'mx-m'
		| 'mx-l'
		| 'mx-xl'
		| 'mx-auto'
		| 'my-0'
		| 'my-xs'
		| 'my-s'
		| 'my-m'
		| 'my-l'
		| 'my-xl'
		| 'my-auto'
		| 'mt-0'
		| 'mt-xs'
		| 'mt-s'
		| 'mt-m'
		| 'mt-l'
		| 'mt-xl'
		| 'mt-auto'
		| 'mr-0'
		| 'mr-xs'
		| 'mr-s'
		| 'mr-m'
		| 'mr-l'
		| 'mr-xl'
		| 'mr-auto'
		| 'mb-0'
		| 'mb-xs'
		| 'mb-s'
		| 'mb-m'
		| 'mb-l'
		| 'mb-xl'
		| 'mb-auto'
		| 'ml-0'
		| 'ml-xs'
		| 'ml-s'
		| 'ml-m'
		| 'ml-l'
		| 'ml-xl'
		| 'ml-auto'
		| 'm-n-xs'
		| 'm-n-s'
		| 'm-n-m'
		| 'm-n-l'
		| 'm-n-xl'
		| 'mx-n-xs'
		| 'mx-n-s'
		| 'mx-n-m'
		| 'mx-n-l'
		| 'mx-n-xl'
		| 'my-n-xs'
		| 'my-n-s'
		| 'my-n-m'
		| 'my-n-l'
		| 'my-n-xl'
		| 'mt-n-xs'
		| 'mt-n-s'
		| 'mt-n-m'
		| 'mt-n-l'
		| 'mt-n-xl'
		| 'mr-n-xs'
		| 'mr-n-s'
		| 'mr-n-m'
		| 'mr-n-l'
		| 'mr-n-xl'
		| 'mb-n-xs'
		| 'mb-n-s'
		| 'mb-n-m'
		| 'mb-n-l'
		| 'mb-n-xl'
		| 'ml-n-xs'
		| 'ml-n-s'
		| 'ml-n-m'
		| 'ml-n-l'
		| 'ml-n-xl';
	// label: string;
	// items: { label: string; value: string }[];
	// Custom props shared between smart and dummy
	// dossierCodesResult: string[];
	// lastDossierCodesOpened: string[];
	// onOpen: React.MouseEventHandler<HTMLButtonElement>;
	// onSearchInputChanged: (dossierCode: string) => any;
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
	 * Position of the paginator, options are "top","bottom" or "both".
	 */
	paginatorPosition?: string;
	/**
	 * Whether to show it even there is only one page.
	 */
	alwaysShowPaginator?: boolean;
	/**
	 * Template of the paginator.
	 */
	paginatorTemplate?: string;
	/**
	 * Content for the left side of the paginator.
	 */
	paginatorLeft?: any;
	/**
	 * Content for the right side of the paginator.
	 */
	paginatorRight?: any;
	/**
	 * Number of page links to display.
	 */
	pageLinkSize?: number;
	/**
	 * Array of integer values to display inside rows per page dropdown.
	 */
	rowsPerPageOptions?: number[];
	/**
	 * Template of the current page report element. Available placeholders are {currentPage},{totalPages},{rows},{first},{last} and {totalRecords}
	 */
	currentPageReportTemplate?: string;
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
	sortOrder?: number;
	/**
	 * An array of SortMeta objects to sort the data by default in multiple sort mode.
	 */
	multiSortMeta?: any[];
	/**
	 * Defines whether sorting works on single column or on multiple columns.
	 */
	sortMode?: string;
	/**
	 * Default sort order of an unsorted column.
	 */
	defaultSortOrder?: number;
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
	selectionMode?: string;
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
	compareSelectionBy?: string;
	/**
	 * A property to uniquely identify a record in data.
	 */
	dataKey?: string;
	/**
	 * Defines whether metaKey is requred or not for the selection.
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
	columnResizeMode?: string;
	/**
	 * When enabled, columns can be reordered using drag and drop.
	 */
	reorderableColumns?: boolean;
	/**
	 * An array of FilterMetadata objects to provide external filters.
	 */
	filters?: object;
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
	tabIndex?: string;
	/**
	 * Unique identifier of a stateful table to use in state storage.
	 */
	stateKey?: string;
	/**
	 * Defines where a stateful table keeps its state, valid values are "session" for sessionStorage, "local" for localStorage and "custom".
	 */
	stateStorage?: string;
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
	 * Callback to invoke when selection changes.
	 */
	onSelectionChange?(e: { originalEvent: Event; value: any }): void;
	/**
	 * Callback to invoke when a row selected with right click.
	 */
	onContextMenuSelectionChange?(e: { originalEvent: Event; value: any }): void;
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
	onSort?(e: { sortField: string; sortOrder: number; multiSortMeta: any }): void;
	/**
	 * Callback to invoke on pagination.
	 */
	onPage?(e: { first: number; rows: number }): void;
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
	onRowClick?(e: { originalEvent: Event; data: any; index: number }): void;
	/**
	 * Callback to invoke when a row is double clicked.
	 */
	onRowDoubleClick?(e: { originalEvent: Event; data: any; index: number }): void;
	/**
	 * Callback to invoke when a row is selected.
	 */
	onRowSelect?(e: { originalEvent: Event; data: any; type: string }): void;
	/**
	 * Callback to invoke when a row is unselected.
	 */
	onRowUnselect?(e: { originalEvent: Event; data: any; type: string }): void;
	/**
	 * Callback to invoke when a row is expanded.
	 */
	onRowExpand?(e: { originalEvent: Event; data: any }): void;
	/**
	 * Callback to invoke when a row is collapsed.
	 */
	onRowCollapse?(e: { originalEvent: Event; data: any }): void;
	/**
	 * Callback to invoke when a context menu is clicked.
	 */
	onContextMenu?(e: { originalEvent: Event; data: any }): void;
	/**
	 * Callback to invoke when a column is reordered.
	 */
	onColReorder?(e: { originalEvent: Event; dragIndex: number; dropIndex: number; columns: any }): void;
	/**
	 * Callback to invoke when a row is reordered.
	 */
	onRowReorder?(e: { originalEvent: Event; value: any; dragIndex: number; dropIndex: number }): void;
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
	onRowEditInit?(e: { originalEvent: Event; data: any }): void;
	/**
	 * Callback to invoke when the save icon is clicked on row editing mode.
	 */
	onRowEditSave?(e: { originalEvent: Event; data: any }): void;
	/**
	 * Callback to invoke when the cancel icon is clicked on row editing mode.
	 */
	onRowEditCancel?(e: { originalEvent: Event; data: any; index: number }): void;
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
} // = DataTableProps; // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps & ISharedExternalProps;

// // Smart Component types
export type ISmartProps = ISmartOwnProps & ISharedProps;
// export type ISmartState = ISmartOwnState & ISmartOwnStateToDummyProps;

export interface ISmartOwnProps {
	// Props to pass and be only used by smart component
}

// interface ISmartOwnState {} // State to be defined and used only inside smart component (i.e., to calculate other internal states and/or dummy props)

export interface ISmartOwnStateToDummyProps {
	// Smart state to be passed to dummy through its props
}

// // Dummy Component types
export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & IHandlers;

export interface IDummyOwnProps {
	// Props needed only by the dummy component
	// engine?: StandardEngine;
	theme?: string;
	fit?: 'full-height' | 'full-width';
	space?: 'm-0' | 'm-xs' | 'm-s' | 'm-m' | 'm-l' | 'm-xl' | 'm-auto';
}

// // Types for event handlings
export interface IHandlers {
	// onChangeHandler: SelectProps['onChange'];
}
