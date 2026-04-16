import { ButtonOverrides } from 'baseui/button';
import { PopoverProps } from 'baseui/popover';
import { ReactNode, SyntheticEvent } from 'react';
import { StyleObject } from 'styletron-standard';
import { IIcon } from '../Icon/types';
import { SidebarItem } from '.';

/** Preset Sidebar sizing options (affects paddings, font-size and line-height). */
export type TSize = 'large' | 'default' | 'compact' | 'mini' | undefined;

export type SidebarItemProps = {
  /**
   * Whether to show a Tooltip with the item label when the sidebar is collapsed.
   */
  hasTooltip?: boolean;
  /**
   * Whether the item reacts to sidebar collapse state.
   * When `true` and the sidebar is collapsed, the label is visually hidden.
   */
  isCollapsible?: boolean;
  /** Item icon. If a string is provided it is treated as an `MIcon` name, otherwise rendered as-is. */
  icon?: ReactNode;
  /**
   * Whether this item should be rendered as icon-only.
   */
  iconOnly?: boolean;
  /**
   * @deprecated use `iconOnly` instead.
   */
  icononly?: string;
  /**
   * @deprecated use `isActive` instead.
   */
  isactive?: string;
  /** Marks the item as active/selected. */
  isActive?: boolean;
  /** Size preset for the item. */
  size?: TSize;
  /** Whether to display the icon chevron indicator next to the main item. */
  hasSubitems?: boolean;
  /** Click handler. */
  onClick?: (event: SyntheticEvent) => void;
  /** Additional className forwarded to the rendered element. */
  className?: string;
  /**
   * Content to render inside the split item.
   * - Can be a React node (static content).
   * - Or a render function that receives a `{ close }` helper,
   *   allowing the content to programmatically close the popover.
   */
  subItems?:
    | React.ReactNode
    | (({ close, groupProps }: { close?: () => void; groupProps?: React.ComponentProps<'nav'> }) => React.ReactNode);
};

interface ButtonWidthOverrides {
  /** CSS width for the left button. */
  leftButtonWidth: string;
  /** CSS width for the right chevron button. */
  rightButtonWidth: string;
}

interface SubComponentsOverrides {
  /** Button overrides for the chevron trigger that opens the sub-menu. */
  splitButtonOverrides?: ButtonOverrides;
  /** Custom widths for the split buttons. */
  buttonWidthOverrides?: ButtonWidthOverrides;
}

export interface SidebarSplitItemProps extends SidebarItemProps {
  /**
   * Override the styles for the main button in the SplitItem component.
   */
  buttonStyles?: StyleObject;
  /**
   *  Overrides for the sub-components of the Sidebar's SplitItem component.
   */
  subComponentsOverrides?: SubComponentsOverrides;
  /**
   * Overrides the size for the icon in the SplitItem component.
   */
  iconSize?: IIcon['size'] | number;
  /** Popover trigger type for the split item sub-menu. */
  triggerType?: PopoverProps['triggerType'];
}

type SidebarGroupChildren = React.ReactElement<SidebarItemProps & { children?: React.ReactNode; id?: string | number }>;

export type SidebarGroupProps = React.ComponentProps<'nav'> & {
  'aria-label': string;
  children: SidebarGroupChildren[] | SidebarGroupChildren;
  /** Size preset propagated to child items when not specified on the item itself. */
  size?: TSize;
};

/**
 * ---------------------------------
 * Dummy and Smart shared props
 * ----------------------------------
 */
interface ISharedOwnProps {
  // Custom props shared between smart and dummy
  /** Optional group rendered at the bottom of the sidebar. */
  bottomGroup?: React.ReactElement<SidebarGroupProps>;
  /** Optional group rendered between the main children and the bottom group. */
  middleGroup?: React.ReactElement<SidebarGroupProps>;
  /** Initial collapsed state on first render. */
  defaultIsCollapsed?: boolean;
  /** Sidebar width when expanded (default is `"380px"`). */
  widthExpanded?: string;
  /** Where to render the collapse/expand button when not in overlay mode. */
  collapseButtonPlacement?: 'top' | 'bottom';
  /** Whether to hide the collapse/expand button when not in overlay mode. */
  hideCollapseButton?: boolean;
  /** Enables overlay mode. */
  asOverlay?: boolean;
  /** In overlay mode, expand the sidebar as an overlay instead of pushing content. */
  expandAsOverlay?: boolean;
  /** In overlay mode, prevent expand-on-hover and expand only via click. */
  onlyExpandOnClick?: boolean;
  /** Whether to auto-focus the collapse/expand button after state changes. */
  autoFocusExpandButton?: boolean;
  fixable?: boolean;
  resizable?: boolean;
  /** Size preset passed down to items/groups (default is `"default"`). */
  size?: TSize;
}

type ISharedExternalProps = {}; // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps & Omit<React.ComponentProps<'div'>, 'ref'>;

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

interface IDummyOwnProps {
  /** Reserved/legacy: fit mode of the sidebar container (not currently used). */
  fit?: 'full-height' | 'full-width';
  /** Reserved/legacy: items data source (not currently used by the v4 Sidebar implementation). */
  items?: any[];
}

/**
 * ---------------------------------
 * Types for event handlings
 * ---------------------------------
 */
export interface IHandlers {
  /** Callback fired when the internal collapsed state changes. */
  onIsCollapsedChange?: (isCollansed: boolean) => void;
}

export type SidebarMenuItemProps = {
  id: string;
  /** Whether the menu item should behave as collapsible. */
  isCollapsible: boolean;
  /**
   * Content to render inside the split item.
   * - Can be a React node (static content).
   * - Or a render function that receives a `{ close }` helper,
   *   allowing the content to programmatically close the popover.
   */
  subItems: NonNullable<SidebarItemProps['subItems']>;
  /** External signal to close the popover (changing this value closes it). */
  callToClose?: any;
  /** Popover placement for the sub-menu content. */
  popoverPlacement?:
    | 'rightTop'
    | 'auto'
    | 'topLeft'
    | 'top'
    | 'topRight'
    | 'right'
    | 'rightBottom'
    | 'bottomRight'
    | 'bottom'
    | 'bottomLeft'
    | 'leftBottom'
    | 'left'
    | 'leftTop';
} & React.ComponentProps<typeof SidebarItem>;
