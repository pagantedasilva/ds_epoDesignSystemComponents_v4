import { PaginatorProps, PaginatorTemplateOptions } from 'primereact/paginator';
import React from 'react';

export type ExtendedPaginatorTemplate =
  | 'Label'
  | 'LabelBorder'
  | 'GoTo'
  | 'GoToBorder'
  | 'GoToLabel'
  | 'GoToLabelBorder'
  | 'ButtonsItemsGoToCorporate'
  | 'ButtonsItemsGoTo'
  | 'ButtonsItemsGoToBorder'
  | 'ItemsLabel'
  | 'ItemsLabelBorder'
  | 'Toolbar'
  | PaginatorTemplateOptions
  | (string & Record<never, never>);

export interface ISmartState {}

// Dummy and Smart shared props
export interface ISharedOwnProps {}

export type ISharedExternalProps = Omit<PaginatorProps, 'template'>;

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
  /**
   * Custom template of the paginator.
   * @defaultValue FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink RowsPerPageDropdown
   */
  template?: ExtendedPaginatorTemplate;
  /**
   * Custom rows per page dropdown label. Available when the template equals 'ButtonsItemsGoToCorporate'.
   * @deprecated temporary property, will be removed after i18n integration.
   * @default 'items per page'
   */
  rowsPerPageDropdownLabel?: React.ReactNode;
}

// Types for event handlings
export interface IHandlers {}
