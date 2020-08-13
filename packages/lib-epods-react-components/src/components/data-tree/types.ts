import TreeNode from 'primereact/components/treenode/TreeNode';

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
	expandedKeys?: any;
	/**
	 * When specified as true, enables the pagination.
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
	 * Defines the selection mode, valid values "single", "multiple", and "checkbox".
	 */
	selectionMode?: string;
	/**
	 * A single or an array of keys to control the selection state.
	 */
	selectionKeys?: any;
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
	rowClassName?(rowData: any): object;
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
	tabIndex?: string;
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
	filters?: object;
	/**
	 * Value of the global filter to use in filtering.
	 */
	globalFilter?: any;
	/**
	 * Mode for filtering valid values are lenient and strict. Default is lenient.
	 */
	filterMode?: string;
	/**
	 * ColumnCroup component for header.
	 */
	headerColumnGroup?: any;
	/**
	 * ColumnCroup component for footer.
	 */
	footerColumnGroup?: any;
	/**
	 * ColumnCroup component for header of frozen columns.
	 */
	frozenHeaderColumnGroup?: any;
	/**
	 * ColumnCroup component for footer of frozen columns.
	 */
	frozenFooterColumnGroup?: any;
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
	columnResizeMode?: string;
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
	onFilter?(filters: any[]): void;
	/**
	 * Callback to invoke when a node is expanded.
	 */
	onExpand?(e: { originalEvent: Event; node: TreeNode }): void;
	/**
	 * Callback to invoke when a node is collapsed.
	 */
	onCollapse?(e: { originalEvent: Event; node: TreeNode }): void;
	/**
	 * Callback to invoke when a node is toggled.
	 */
	onToggle?(e: { originalEvent: Event; value: any }): void;
	/**
	 * Callback to invoke on pagination.
	 */
	onPage?(e: { first: number; rows: number }): void;
	/**
	 * Callback to invoke on sort.
	 */
	onSort?(e: { sortField: string; sortOrder: number; multiSortMeta: any }): void;
	/**
	 * Callback to invoke when a node is selected.
	 */
	onSelect?(e: { originalEvent: Event; node: TreeNode }): void;
	/**
	 * Callback to invoke when a node is unselected.
	 */
	onUnselect?(e: { originalEvent: Event; node: TreeNode }): void;
	/**
	 * Callback to invoke when a row is clicked.
	 */
	onRowClick?(e: { originalEvent: Event; node: TreeNode }): void;
	/**
	 * Callback to invoke when selection changes.
	 */
	onSelectionChange?(e: { originalEvent: Event; value: any }): void;
	/**
	 * Callback to invoke when selection changes with a context menu.
	 */
	onContextMenuSelectionChange?(e: { originalEvent: Event; value: any }): void;
	/**
	 * Callback to invoke when a column is resized.
	 */
	onColumnResizeEnd?(e: { element: HTMLElement; delta: number }): void;
	/**
	 * Callback to invoke when a column is reordered.
	 */
	onColReorder?(e: { dragIndex: number; dropIndex: number; columns: any }): void;
	/**
	 * Callback to invoke when a context menu is clicked.
	 */
	onContextMenu?(e: { originalEvent: Event; node: any }): void;
} // = DataTreeProps; // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps & ISharedExternalProps;

// // Smart Component types
export type ISmartProps = ISmartOwnProps & ISharedProps;
// export type ISmartState = ISmartOwnState & ISmartOwnStateToDummyProps;

export interface ISmartOwnProps {
	// Props to pass and be only used by smart component
}

// interface ISmartOwnState {} // State to be defined and used only inside smart component (i.e: to calculate other internal states and/or dummy props)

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
	space?:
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
}

// // Types for event handlings
export interface IHandlers {
	// onChangeHandler: SelectProps['onChange'];
}
