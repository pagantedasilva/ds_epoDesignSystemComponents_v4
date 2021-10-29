type FirstPageLinkType = React.ReactNode;

type PrevPageLinkType = React.ReactNode;

type PageLinksType = React.ReactNode;

type NextPageLinkType = React.ReactNode;

type LastPageLinkType = React.ReactNode;

type RowsPerPageDropdownType = React.ReactNode;

type CurrentPageReportType = React.ReactNode;

export interface PaginatorTemplateOptions {
	layout?: string;
	FirstPageLink?: FirstPageLinkType;
	PrevPageLink?: PrevPageLinkType;
	PageLinks?: PageLinksType;
	NextPageLink?: NextPageLinkType;
	LastPageLink?: LastPageLinkType;
	RowsPerPageDropdown?: RowsPerPageDropdownType;
	CurrentPageReport?: CurrentPageReportType;
}

export type PaginatorTemplate =
	| 'Label'
	| 'LabelBorder'
	| 'GoTo'
	| 'GoToBorder'
	| 'GoToLabel'
	| 'GoToLabelBorder'
	| 'ButtonsItemsGoTo'
	| 'ButtonsItemsGoToBorder'
	| 'ItemsLabel'
	| 'ItemsLabelBorder'
	| 'Toolbar';

export interface ISmartState {}

// Dummy and Smart shared props
export interface ISharedOwnProps {}

export interface ISharedExternalProps {
	/**
	 * Unique identifier of the element.
	 */
	id?: string;
	/**
	 * 	Style class of the component.
	 */
	className?: string;
	/**
	 * Template of the paginator.
	 */
	paginatorTemplate?: PaginatorTemplate;
	/**
	 *	Number of total records
	 */
	totalRecords: number;
	/**
	 * Data count to display per page
	 */
	rows: number;
	/**
	 * Zero-relative number of the first row to be displayed
	 */
	first: number;
	/**
	 * The page number
	 */
	page: any;
	/**
	 * Callback to invoke when page changes, the event object contains information about the new state
	 */
	onPageChange?: (e: any) => any;
	/**
	 * Set the internal page state
	 */
	setCurrentPage: (e: any) => any;
	/**
	 * Set the Zero-relative number of the first row
	 */
	setCustomFirst: (e: any) => any;
} // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps & ISharedExternalProps;

// Smart Component types
export type ISmartProps = ISmartOwnProps & ISharedProps;
// export type ISmartState = ISmartOwnState & ISmartOwnStateToDummyProps;

export interface ISmartOwnProps {
	// Props to pass and be only used by smart component
}

export interface ISmartOwnStateToDummyProps {
	// Smart state to be passed to dummy through its props
}

// Dummy Component types
export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & IHandlers;

export interface IDummyOwnProps {
	// Props needed only by the dummy component
	rootref?: any;
}

// Types for event handlings
export interface IHandlers {}
