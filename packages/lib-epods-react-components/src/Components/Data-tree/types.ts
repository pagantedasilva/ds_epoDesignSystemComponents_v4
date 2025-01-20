import { TreeTableProps } from 'primereact/treetable';
import { ExtendedPaginatorTemplate } from '../Paginator/types';

export declare const Size: {
  readonly mini: 'mini';
  readonly compact: 'compact';
  readonly default: 'default';
  readonly large: 'large';
};

export interface ISmartState {}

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

export type ISharedExternalProps = Omit<TreeTableProps, 'size' | 'paginatorTemplate'>;

type ISharedProps = ISharedOwnProps & ISharedExternalProps;

// Smart Component types
export type ISmartProps = ISmartOwnProps & ISharedProps;

export interface ISmartOwnProps {}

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
