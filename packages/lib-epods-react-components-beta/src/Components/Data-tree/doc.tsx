import React, { Component } from 'react';
import { ISmartProps, ISmartState } from './types';
import { withPermissionsProps } from '../../hoc/withPermissions';
import { ColumnGroup } from 'index';

type PropsType = ISmartProps & withPermissionsProps;

/**
 * The DataTree is used to display a hierarchical list of items.
 *
 * The select and search controls allow the user to select an option or options.
 *
 * Select menus in Base hover atop of a selection menu while providing a simple list of options. Proper spacing, color, and a check-mark are clear indicators of a selection. Each menu is scrollable, if applicable.
 *
 * Note: by default, id and label are default properties that Select components look for in options array objects. To adapt to custom properties, use the labelKey and valueKey to override the defaults.
 */
export class DocDataTree extends Component<IPropTypes, ISmartState> {
	static defaultProps = {
		id: null,
		value: null,
		header: null,
		footer: null,
		style: null,
		className: null,
		tableStyle: null,
		tableClassName: null,
		expandedKeys: null,
		paginator: false,
		paginatorPosition: 'bottom',
		alwaysShowPaginator: true,
		paginatorTemplate: 'FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink RowsPerPageDropdown	',
		paginatorLeft: null,
		paginatorRight: null,
		pageLinkSize: 5,
		rowsPerPageOptions: null,
		currentPageReportTemplate: '({currentPage} of {totalPages})',
		first: 0,
		rows: null,
		totalRecords: null,
		lazy: false,
		sortField: null,
		sortOrder: null,
		multiSortMeta: null,
		sortMode: 'single',
		defaultSortOrder: 1,
		selectionMode: null,
		selectionKeys: null,
		contextMenuSelectionKey: null,
		metaKeySelection: true,
		propagateSelectionUp: true,
		propagateSelectionDown: true,
		autoLayout: false,
		rowClassName: null,
		loading: false,
		loadingIcon: 'pi pi-spinner',
		tabIndex: null,
		scrollable: false,
		scrollHeight: null,
		reorderableColumns: false,
		filters: null,
		globalFilter: null,
		filterMode: 'lenient',
		headerColumnGroup: null,
		footerColumnGroup: null,
		frozenHeaderColumnGroup: null,
		frozenFooterColumnGroup: null,
		frozenWidth: null,
		resizableColumns: false,
		columnResizeMode: 'fit',
		emptyMessage: 'No records found',
	};

	render() {
		return <></>;
	}
}

interface IPropTypes {
	/**
	 * Unique identifier of the element.
	 */
	id?: string;
	/**
	 * An array of treenodes to display.
	 */
	value?: [];
	/**
	 * 	Header content of the table.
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
	className?: any;
	/**
	 * Inline style of the table element.
	 */
	tableStyle?: object;
	/**
	 * Style class of the table element.
	 */

	tableClassName?: any;
	/**
	 * An array of keys to represent the state of the tree expansion state in controlled mode.
	 */

	expandedKeys?: [];
	/**
	 * When specified as , enables the pagination.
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
	 * FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink RowsPerPageDropdown	Template of the paginator.
	 */
	paginatorTemplate?: string;
	/**
	 * Content for the left side of the paginator.
	 */
	paginatorLeft?: Element;
	/**
	 * Content for the right side of the paginator.
	 */

	paginatorRight?: Element;
	/**
	 * Number of page links to display.
	 */
	pageLinkSize?: number;
	/**
	 * 	Array of integer values to display inside rows per page dropdown.
	 */
	rowsPerPageOptions?: [];
	/**
	 * 	Template of the current page report element. Available placeholders are {currentPage}, {totalPages}, {rows}, {first}, {last} and {totalRecords}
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

	multiSortMeta?: [];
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
	 * Defines whether metaKey is requred or not for the selection. When  metaKey needs to be
	 * pressed to select or unselect an item and when set to false selection of each item can be
	 * toggled individually. On touch enabled devices, metaKeySelection is turned off automatically.
	 */
	metaKeySelection?: boolean;
	/**
	 * Whether checkbox selections propagate to ancestor nodes.
	 */

	propagateSelectionUp?: boolean;
	/**
	 * Whether checkbox selections propagate to descendant nodes
	 */

	propagateSelectionDown?: boolean;
	/**
	 * Whether the cell widths scale according to their content or not.
	 */

	autoLayout?: boolean;
	/**
 	Function that takes the row data and returns an object in "{'styleclass' : condition}" format to define a classname for a particular now.
 	*/
	rowClassName?: () => any;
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
	filters?: [];
	/**
	 * Value of the global filter to use in filtering.
	 */

	globalFilter?: any;
	/***
	 * Mode for filtering valid values are lenient and strict. Default is lenient.
	 */
	filterMode?: string;
	/**
	 * ColumnCroup component for header.
	 */
	headerColumnGroup?: ColumnGroup;
	/**
	 * ColumnCroup component for footer.
	 */

	footerColumnGroup?: ColumnGroup;
	/**
	 * ColumnCroup component for header of frozen columns.
	 */

	frozenHeaderColumnGroup?: ColumnGroup;
	/**
	 * ColumnCroup component for footer of frozen columns.
	 */
	frozenFooterColumnGroup?: ColumnGroup;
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
	 * Callback to invoke when a node is expanded.
	 */
	onExpand?: (event: any) => any;
	/**
	 * Callback to invoke when a node is collapsed.
	 */
	onCollapse?: (event: any) => any;
	/**
	 * Callback to invoke when a node is toggled.
	 */
	onToggle?: (event: any) => any;
	/**
	 * Callback to invoke on pagination.
	 */
	onPage?: (event: any) => any;
	/**
	 * Callback to invoke on sort.
	 */
	onSort?: (event: any) => any;
	/**
	 * Callback to invoke on filtering.
	 */
	onFilter?: (event: any) => any;
	/**
	 * Callback to invoke when a node is selected.
	 */

	onSelect?: (event: any) => any;
	/**
	 * Callback to invoke when a node is unselected.
	 */
	onUnselect?: (event: any) => any;
	/**
	 * Callback to invoke when a row is clicked.
	 */
	onRowClick?: (event: any) => any;
	/**
	 * Callback to invoke when selection changes.
	 */
	onSelectionChange?: (event: any) => any;
	/**
	 *
	 *  Callback to invoke when selection changes with a context menu.
	 */
	onContextMenuSelectionChange?: (event: any) => any;
	/**
	 * Callback to invoke when a column is resized.
	 */

	onColumnResizeEnd?: (event: any) => any;
	/**
	 * Callback to invoke when a column is reordered.
	 */
	onColReorder?: (event: any) => any;
	/**
	 * Callback to invoke when a context menu is clicked.
	 */
	onContextMenu?: (event: any) => any;
	/**
	 * Add space to the component
	 */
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
}

export default DocDataTree;
