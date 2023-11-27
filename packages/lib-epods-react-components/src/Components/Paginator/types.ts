import { PaginatorProps } from 'primereact/paginator';

export interface ISmartState {}

// Dummy and Smart shared props
export interface ISharedOwnProps {}

export type ISharedExternalProps = PaginatorProps;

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
	/**
	 * Current page
	 */
	page: any;
	/**
	 * Data count to display per page
	 */
	rows: number;
	/**
	 *	Number of total records
	 */
	totalRecords: number;
	/**
	 * Set the internal page state
	 */
	setCurrentPage: (e: any) => any;
	/**
	 * Set the Zero-relative number of the first row
	 */
	setCustomFirst: (e: any) => any;
	rootRef?: any;
}

// Types for event handlings
export interface IHandlers {}
