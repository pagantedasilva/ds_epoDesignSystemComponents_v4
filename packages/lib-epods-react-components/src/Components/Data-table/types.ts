import { DataTableProps, DataTableValueArray } from 'primereact/datatable';
import { ExtendedPaginatorTemplate } from '../Paginator/types';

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
  /**
   * Template of the paginator. For details, refer to the template section of the paginator documentation for further options.
   * @defaultValue FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink RowsPerPageDropdown
   */
  paginatorTemplate?: ExtendedPaginatorTemplate;
  /**
   * Defines the header sorting icons hiding mode, valid values are "true" and "false".
   * @defaultValue false
   */
  sortingIconHide?: boolean;
  /**
   * Unique identifier for test purposes.
   */
  testId?: string;
}

// We want our own size definition
export type ISharedExternalProps = Omit<DataTableProps<DataTableValueArray>, 'size' | 'paginatorTemplate'>;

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
