import { ButtonOverrides } from 'baseui/button';
import { MenuOverrides, MenuProps } from 'baseui/menu';
import { PopoverOverrides } from 'baseui/popover';
import React, { ReactNode } from 'react';

export type TItem = {
  id?: number | string;
  label: string;
  disabled?: boolean;
  icon?: React.ReactNode | boolean;
  colorIcon?: string;
  checked?: boolean;
  custom?: any; // forced to any
};

export type ItemT = TItem;
export type ArrayItemsT = ItemT[];
export type GroupedItemsT = {
  __ungrouped: ArrayItemsT;
  [key: string]: ArrayItemsT;
};
export type ItemsT = ArrayItemsT | GroupedItemsT;

/**
 *
 *  Dummy and Smart shared props
 *
 */
// Custom props shared between smart and dummy
export interface ISharedOwnProps {
  /**
   * Defines the variant of the component
   */
  theme?:
    | 'primary'
    | 'secondary'
    | 'tertiary'
    | 'minimal'
    | 'tab'
    | 'toggle'
    | 'outline'
    | 'tertiary-phantom'
    | 'toggle-phantom'
    | 'input';
  /**
   * Defines the shape of the component
   */
  shape?: 'default' | 'pill' | 'round' | 'square' | 'first' | 'last';
  /**
   * Defines the size of the component
   */
  size?: 'default' | 'large' | 'compact' | 'mini';
  /**
   * Defines the shape of the component
   */
  buttongroupShape?: 'default' | 'pill' | 'round' | 'square' | 'first' | 'last';
  /**
   * Defines the icon for each item list
   */
  icon?: React.ReactNode;
  /**
   * Content of the Dropdown button
   */
  children?: ReactNode;
  /**
   * Defines the shape of the item list
   */
  items?: ItemsT;
  /**
   * Event triggered when an item is selected
   */
  onItemSelect?: (item: any) => void;
  /**
   * The style object used for list
   */
  styleListContainer?: object;
  /**
   * Popover placement
   */
  popoverPlacement?:
    | 'bottomLeft'
    | 'auto'
    | 'topLeft'
    | 'top'
    | 'topRight'
    | 'rightTop'
    | 'right'
    | 'rightBottom'
    | 'bottomRight'
    | 'bottom'
    | 'leftBottom'
    | 'left'
    | 'leftTop';
  /**
   * Alternative mount node
   */
  popoverMountNode?: any;
  /**
   * Renders the list items should be checkboxes
   */
  multiselect?: boolean;
  /**
   * Renders the dropdown list in disabled mode
   */
  disabled?: boolean;
  /**
   * Renders any component that is passed on via prop
   */
  nestedComponent?: ReactNode;
  /*
   * rootProps
   */
  rootProps?: any;
  /*
   *
   */
  iconChevron?: boolean | string;
  /*
   * // DEPRECATED, replaced by onClickOutside
   * // Check if something miising to remove on code
   */
  callToClose?: any;
  /*
   * Event for clicking outside
   */
  onClickOutside?: () => void;
  /*
   * Closes panel on scroll if true
   * values: window | ref | "all" | true
   */
  closeOnScroll?: any;
  /*
   * allows to un stack on scroll
   */
  ignoreBoundary?: boolean;
  buttonClassName?: any;
  /**
   * Callback called when any close event happens
   */
  onClose?: () => void;
  /**
   * Allows custom styles for the child List component
   */
  isCustomSizeList?: boolean;
  /**
   * Sets isLoading state
   */
  isLoading?: boolean;
  /**
   * shows the popover arrow
   */
  showArrow?: boolean;
  /**
   * Allows to override popover
   */
  popoverOverrides?: PopoverOverrides;
  /**
   *
   */
  popoverListOverrides?: MenuOverrides;
  /**
   *
   */
  buttonOverrides?: ButtonOverrides;
  /**
   *
   */
  popoverProps?: any;
  /**
   * Exposed property for setting/controlling if popover is opened
   */
  isPopoverOpen?: boolean;

  onOpenCallback?: () => void;

  focusInset?: boolean;
  /*
  * // Distinguish between all the corporate components that 
  * // can be using use this neutral Dropdown-button component
  */
  componentToTest?: string
}

// External libraries props shared between smart and dummy
type ISharedExternalProps = Omit<Omit<Omit<MenuProps, 'ref'>, 'children'>, 'size'> &
  Omit<React.ComponentPropsWithoutRef<'button'>, 'children'>;
type ISharedProps = ISharedOwnProps & ISharedExternalProps;

/**
 *
 * Smart Component types
 *
 */
// Props to pass and be only used by smart component
export interface ISmartOwnProps {}

// State to be defined and used only inside smart component
// (i.e., to calculate other internal states and/or dummy props)
export interface ISmartOwnState {}

// Smart state to be passed to dummy through its props
export interface ISmartOwnStateToDummyProps {}

export type ISmartProps = ISmartOwnProps & ISharedProps;
export type ISmartState = ISmartOwnState & ISmartOwnStateToDummyProps;

/**
 *
 * Dummy Component types
 *
 */
// Props needed only by the dummy component
export interface IDummyOwnProps {}

/**
 *
 * Types for event handlings
 *
 */
export interface IHandlers {
  onItemSelect?: ((item: TItem) => void) | undefined;
}

export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & IHandlers;
