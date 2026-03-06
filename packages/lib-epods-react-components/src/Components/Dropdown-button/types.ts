import { ButtonOverrides } from 'baseui/button';
import { MenuOverrides, MenuProps } from 'baseui/menu';
import { PopoverOverrides } from 'baseui/popover';
import React, { ReactNode } from 'react';
import { IDummyProps as PopoverProps } from '../Popover/typesStateless';

export type TItem = {
  id?: number | string;
  label?: string;
  disabled?: boolean;
  icon?: React.ReactNode | boolean;
  colorIcon?: string;
  checked?: boolean;
  /**
   * Render a separator between the items.
   */
  separator?: boolean;
  divider?: boolean;
  [key: string]: any; // forced to any
};

export type ItemT = TItem;
export type ArrayItemsT = ItemT[];
export type GroupedItemsT = {
  __ungrouped: ArrayItemsT;
  [key: string]: ArrayItemsT;
};
export type ItemsT = ArrayItemsT | GroupedItemsT;

export declare const THEME: {
  readonly primary: 'primary';
  readonly secondary: 'secondary';
  readonly tertiary: 'tertiary';
  readonly minimal: 'minimal';
  readonly tab: 'tab';
  readonly toggle: 'toggle';
  readonly outline: 'outline';
  readonly 'tertiary-phantom': 'tertiary-phantom';
  readonly 'toggle-phantom': 'toggle-phantom';
  readonly input: 'input';
};

export declare const SHAPE: {
  readonly default: 'default';
  readonly pill: 'pill';
  readonly round: 'round';
  readonly square: 'square';
  readonly first: 'first';
  readonly last: 'last';
};

export declare const SIZE: {
  readonly default: 'default';
  readonly large: 'large';
  readonly compact: 'compact';
  readonly mini: 'mini';
};

export declare const BUTTON_GROUP_SHAPE: {
  readonly default: 'default';
  readonly pill: 'pill';
  readonly round: 'round';
  readonly square: 'square';
  readonly first: 'first';
  readonly last: 'last';
};

export declare const POPOVER_PLACEMENT: {
  readonly bottomLeft: 'bottomLeft';
  readonly auto: 'auto';
  readonly topLeft: 'topLeft';
  readonly top: 'top';
  readonly topRight: 'topRight';
  readonly rightTop: 'rightTop';
  readonly right: 'right';
  readonly rightBottom: 'rightBottom';
  readonly bottomRight: 'bottomRight';
  readonly bottom: 'bottom';
  readonly leftBottom: 'leftBottom';
  readonly left: 'left';
  readonly leftTop: 'leftTop';
};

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
  theme?: keyof typeof THEME;
  /**
   * Defines the shape of the component
   */
  shape?: keyof typeof SHAPE;
  /**
   * Defines the size of the component
   */
  size?: keyof typeof SIZE;
  /**
   * Defines the shape of the component
   */
  buttonGroupShape?: keyof typeof BUTTON_GROUP_SHAPE;
  /**
   * Defines the icon for each item list
   */
  icon?: string;
  /**
   * Content of the Dropdown button
   */
  children?: ReactNode;
  /**
   * Defines the shape of the item list
   */
  items?: ItemsT;
  /**
   * The style object used for list
   */
  styleListContainer?: object;
  /**
   * Popover placement
   */
  popoverPlacement?: keyof typeof POPOVER_PLACEMENT;
  /**
   * Alternative mount node
   */
  popoverMountNode?: HTMLElement;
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
   * icon to be displayed as chevron
   */
  iconChevron?: boolean | string;
  /*
   * Closes panel on scroll if true
   * values: window | ref | "all" | true
   */
  closeOnScroll?: any;
  /*
   * allows to un stack on scroll
   */
  ignoreBoundary?: boolean;
  /**
   * ClassName to be passed to the button component
   */
  buttonClassName?: string;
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
   * Overrides for the list
   */
  popoverListOverrides?: MenuOverrides;
  /**
   *
   */
  buttonOverrides?: ButtonOverrides;
  /**
   * Props to be passed to the popover
   */
  popoverProps?: Omit<PopoverProps, 'children' | 'content' | 'isOpen'>;
  /**
   * Exposed property for setting/controlling if popover is opened
   */
  isPopoverOpen?: boolean;
  /**
   *
   */
  callToClose?: any;
  /*
   * Event for clicking outside
   */
  onClickOutside?: () => void;
  /**
   * Callback called when dropdown opens
   */
  onOpenCallback?: () => void;
  /**
   * Callback called when any close event happens
   */
  onClose?: () => void;
  /**
   * Event triggered when an item is selected
   */
  onItemSelect?: (item: TItem) => void;

  focusInset?: boolean;
  /*
   * Distinguish between all the corporate components that
   * can be using use this neutral Dropdown-button component
   */
  testId?: string;
  /**
   * Prevents the click event from bubbling up the component tree when set to true
   */
  stopPropagation?: boolean;
}

// External libraries props shared between smart and dummy
type ISharedExternalProps = Omit<MenuProps, 'ref' | 'children' | 'size'> &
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
export interface IHandlers {}

export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & IHandlers;
