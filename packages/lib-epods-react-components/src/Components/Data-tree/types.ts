import { PaginatorTemplate } from 'primereact/paginator';
import { TreeTableProps } from 'primereact/treetable';

export interface ISmartState {}

// Dummy and Smart shared props
export interface ISharedOwnProps {
	rootref?: any;
	stripped?: boolean;
	bordered?: boolean;
	size?: 'mini' | 'compact' | 'default' | 'large';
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
	verticalCellAlignment?: 'top' | 'middle' | 'bottom';
}

export type ISharedExternalProps = TreeTableProps;

type ISharedProps = ISharedOwnProps & ISharedExternalProps;

// Smart Component types
export type ISmartProps = ISmartOwnProps & ISharedProps;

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

export interface IDummyOwnProps {
	// Props needed only by the dummy component
}

export interface IHandlers {
	// Types for event handlings
}
