type FirstPageLinkType = React.ReactNode;

type PrevPageLinkType = React.ReactNode;

type PageLinksType = React.ReactNode;

type NextPageLinkType = React.ReactNode;

type LastPageLinkType = React.ReactNode;

type RowsPerPageDropdownType = React.ReactNode;

type CurrentPageReportType = React.ReactNode;

export interface PaginatorTemplateOptions {
	layout: string;
	FirstPageLink?: FirstPageLinkType;
	PrevPageLink?: PrevPageLinkType;
	PageLinks?: PageLinksType;
	NextPageLink?: NextPageLinkType;
	LastPageLink?: LastPageLinkType;
	RowsPerPageDropdown?: RowsPerPageDropdownType;
	CurrentPageReport?: CurrentPageReportType;
}

export interface ISmartState {}

// Dummy and Smart shared props
export interface ISharedOwnProps { }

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
	paginatorTemplate?: 'Label' | 'LabelBorders' | 'GoTo' | 'GoToBorder' | 'GoToLabel' | 'GoToLabelBorder' | 'ButtonsItemsGoTo' | 'ButtonsItemsGoToBorder' | 'ItemsLabel' | 'ItemsLabelBorder' | 'Toolbar' | '';
	/**
	 *
	 */
	template?: PaginatorTemplateOptions
	/**
	 *
	 */
	forwardedRef?: any;
	/**
	 *
	 */
	totalRecords: number;
	/**
	 *
	 */
	rows: number;
	/**
	 *
	 */
	first: number;
	/**
	 *
	 */
	page: number;
	/**
	 *
	 */
	onPageChange?: (e: any) => any;
	/**
	 *
	 */
	setCurrentPage: (e: any) => any;
	/**
	 *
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
export interface IHandlers { }
