import { ReactNode } from "react";

/**
 * ---------------------------------
 * Dummy and Smart shared props
 * ----------------------------------
 */
interface ISharedOwnProps {
	// Custom props shared between smart and dummy
	/**
	 * List of events to display in the timeline
	 */
	events: TimelineEvent[];
	/**
	 * Time of access in unix time or as a Date
	 */
	accessTime: number | Date;
	/**
	 * Function to execute when sorting
	 */
	onSortOrder: (sortOrder: SortOrder) => void;
	/**
	 * Initial sort direction
	 */
	sortOrderDirection: SortOrder;
	/**
	 * Function to execute when changing display mode
	 */
	onDisplayMode: (mode: TimelineMode) => void;
	/**
	 * Initial display mode
	 */
	displayMode: TimelineMode;
	/**
	 * Initial expansion mode
	 */
	expanded: boolean;
	/**
	 * Function to execute when changing expanded state
	 */
	onToggle: () => void;
	/**
	 * Title of the timeline 'Comments and timeline' by default
	 */
	timelineTitle?: string;
	/**
	 * The action status details of the 'Comments and timeline'
	 */
	actionStatusDetails?: any;
	/**
	 * Adding new custom action components 'Comments and timeline'
	 */
	customActionComponents?: CustomActionComponents;
}

type ISharedExternalProps = {}; // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps;

/**
 * ---------------------------------
 * Smart Component types
 * ---------------------------------
 */
export type ISmartProps = ISmartCustomProps & ISharedExternalProps;
export type ISmartCustomProps = ISmartOwnProps & ISharedProps;

// Props to pass and be only used by smart component
interface ISmartOwnProps {}

export type ISmartState = ISmartOwnState & ISmartOwnStateToDummyProps;

// State to be defined and used only inside smart component (i.e., to calculate other internal states and/or dummy props)
interface ISmartOwnState {}

// Smart state to be passed to dummy through its props
interface ISmartOwnStateToDummyProps {}

/**
 * ---------------------------------
 *  Dummy Component types
 * ---------------------------------
 */

export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & ISharedExternalProps & IHandlers;

interface IDummyOwnProps {}

/**
 * ---------------------------------
 * Types for event handlings
 * ---------------------------------
 */
export interface IHandlers {}

/**
 * Possible display modes for the Timeline component
 */
export type TimelineMode = 'list' | 'grid';

/**
 * Possible sort orders for the Timeline component
 */
export type SortOrder = 'asc' | 'desc';

export interface TimelineSort {
	onSortOrder: (sortDirection: SortOrder) => void;
	sortOrderDirection: SortOrder;
}

/**
 * TODO: Review entry data
 */
export interface TimelineEvent {
	status?: 'primary' | 'secondary' | 'outline';
	colour?: string;
	latest?: boolean;
	viewed: Date;
	id: string;
	date: Date;
	role: string;
	note: string;
	type: string;
	icon: string;
	name: string;
	mode?: TimelineMode;
	sort?: SortOrder;
	dissenting?: boolean | null | undefined;
	isCurrentUser?: boolean | null | undefined;
	action?: string | null | undefined;
	taskKey?: string | null | undefined;
	actionStatusDetails?: any;
	customActionComponents?: CustomActionComponents;
	actionData?: any
}

export interface TimelineProps extends TimelineSort {
	isHistory: boolean;
	events: TimelineEvent[];
	expanded: boolean;
	onToggle: () => void;
	onDisplayMode: (mode: TimelineMode) => void;
	displayMode: TimelineMode;
	accessTime: number;
	timelineTitle?: string;
	actionStatusDetails?: any;
	customActionComponents?: CustomActionComponents;
}

export interface TimelineActions extends TimelineSort {
	className?: string;
	onChange: (mode: TimelineMode) => void;
	onToggle: () => void;
	mode: TimelineMode;
	isTimelineExpanded: boolean;
}

export interface CustomActionComponents {
	[key: string]: ReactNode;
 }
