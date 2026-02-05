import { BreadcrumbsProps } from 'baseui/breadcrumbs';
import { BaseCustomProps } from '../../Utilities/types/SharedProps';
import React from 'react';

export interface IItems {
  home?: boolean;
  icon?: string;
  label?: string | React.ReactNode;
  ellipsis?: boolean;
  href?: string;
  navLink?: any;
}

/**
 * ---------------------------------
 * Dummy and Smart shared props
 * ----------------------------------
 */
export interface ISharedOwnProps {
  __internal?: {
    CorporateView?: React.ComponentType<{
      item: IItems;
    }>;
  };
}

type ISharedExternalProps = BreadcrumbsProps; // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps & BaseCustomProps & React.ComponentPropsWithRef<'nav'>;

/**
 * ---------------------------------
 * Smart Component types
 * ---------------------------------
 */
export type ISmartProps = ISmartCustomProps & ISharedExternalProps;
export type ISmartCustomProps = ISmartOwnProps & ISharedProps;

// Props to pass and be only used by smart component
export interface ISmartOwnProps {
  /**
   * Items to show when breadcrumbs are collapsed
   */
  uncollapsedItems?: number;
  /**
   * Links to be displayed
   */
  items?: IItems[];
  /**
   * The breadcrumbs are collapsed on render
   */
  collapse?: boolean;
  /**
   * Enables collapsed items to be shown on hover
   */
  collapsePopover?: boolean;
  /**
   * Custom handler for programmatic navigation on breadcrumb item click or
   * Enter button keydown events
   */
  onNavigate?: (item: IItems) => void;
  // @deprecated has no impact on the component and will be removed in the follow-up version.
  truncate?: boolean;
}

export type ISmartState = ISmartOwnState & ISmartOwnStateToDummyProps;

// State to be defined and used only inside smart component (i.e., to calculate other internal states and/or dummy props)
export interface ISmartOwnState {}

// Smart state to be passed to dummy through its props
export interface ISmartOwnStateToDummyProps {}

/**
 * ---------------------------------
 *  Dummy Component types
 * ---------------------------------
 */
export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & ISharedExternalProps & IHandlers;

export interface IDummyOwnProps {}

/**
 * ---------------------------------
 * Types for event handlings
 * ---------------------------------
 */
export interface IHandlers {
  // onChangeHandler: SelectProps['onChange'];
}
