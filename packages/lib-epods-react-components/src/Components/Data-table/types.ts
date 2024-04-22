import { DataTableProps, DataTableValueArray } from 'primereact/datatable';

export interface ISmartState {}

export declare const Size: {
	readonly mini: 'mini';
	readonly compact: 'compact';
	readonly default: 'default';
	readonly large: 'large';
};

// Dummy and Smart shared props
export interface ISharedOwnProps {
	/**
	 * Define to set alternative sizes. Valid values: "mini", "compact", "default" and "large".
	 * @defaultValue default
	 */
	size?: keyof typeof Size;
}

// We want our own size definition
export type ISharedExternalProps = Omit<DataTableProps<DataTableValueArray>, 'size'>;

type ISharedProps = ISharedOwnProps & ISharedExternalProps;

// // Smart Component types
export type ISmartProps = ISmartOwnProps & ISharedProps;

// Props to pass and be only used by smart component
export interface ISmartOwnProps {}

// interface ISmartOwnState {} // State to be defined and used only inside smart component (i.e., to calculate other internal states and/or dummy props)

// Smart state to be passed to dummy through its props
export interface ISmartOwnStateToDummyProps {}

// Dummy Component types
export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & IHandlers;

// Props needed only by the dummy component
export interface IDummyOwnProps {}

// Types for event handlings
export interface IHandlers {}
