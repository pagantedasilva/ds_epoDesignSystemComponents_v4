import { DataTableBaseProps, DataTableValueArray } from 'primereact/datatable';
import { PaginatorTemplate } from 'primereact/paginator';

export interface ISmartState {}

// Dummy and Smart shared props
export interface ISharedOwnProps {
	stripped?: boolean;
	bordered?: boolean;
	columns?: { field: string; header: string }[] | undefined;
	hideColumns?: 'header' | 'footer';
	children?: any;
	size?: 'mini' | 'compact' | 'default' | 'large';
	justifyCenterHeader?: boolean;
}

export type ISharedExternalProps = DataTableBaseProps<DataTableValueArray>;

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
	 *
	 */
	fixedPaginator?: boolean;
	/**
	 *
	 */
	verticalHeaderAlignment?: 'top' | 'middle' | 'bottom';
	/**
	 *
	 */
	verticalCellAlignment?: 'top' | 'middle' | 'bottom';
	/**
	 * Number of rows to display per page.
	 */
	rowsPerPage?: number;
	rootClassName?: any;
}

// // Types for event handlings
export interface IHandlers {
	// onChangeHandler: SelectProps['onChange'];
}
