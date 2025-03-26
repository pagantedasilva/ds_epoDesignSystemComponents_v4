import { ReactNode } from 'react';
import { SidebarItem } from '.';
import { StyleObject } from 'styletron-standard';

export type TSize = 'large' | 'default' | 'compact' | 'mini' | undefined;

export type SidebarItemProps = {
  hasTooltip?: boolean;
  isCollapsible?: boolean;
  icon?: ReactNode;
  icononly?: string;
  isactive?: string;
  size?: TSize;
  hasSubitems?: boolean;
  className?: string;
};

export interface SidebarSplitItemProps extends SidebarItemProps {
  /**
   * Overrides the styles for the main button in the SplitItem component.
   */
  buttonStyles?: StyleObject;
}

export type SidebarGroupProps = React.ComponentProps<'nav'> & {
  'aria-label': string;
  children: React.ReactElement<SidebarItemProps>[] | React.ReactElement<SidebarItemProps>;
  size?: TSize;
};

/**
 * ---------------------------------
 * Dummy and Smart shared props
 * ----------------------------------
 */
interface ISharedOwnProps {
  // Custom props shared between smart and dummy
  bottomGroup?: React.ReactElement<SidebarGroupProps>;
  middleGroup?: React.ReactElement<SidebarGroupProps>;
  defaultIsCollapsed?: boolean;
  widthExpanded?: string;
  collapseButtonPlacement?: 'top' | 'bottom';
  hideCollapseButton?: boolean;
  asOverlay?: boolean;
  expandAsOverlay?: boolean;
  onlyExpandOnClick?: boolean;
  autoFocusExpandButton?: boolean;
  fixable?: boolean;
  resizable?: boolean;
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
  fit?: 'full-height' | 'full-width';
  items?: any[];
}

/**
 * ---------------------------------
 * Types for event handlings
 * ---------------------------------
 */
export interface IHandlers {
  onIsCollapsedChange?: (isCollansed: boolean) => void;
}

export type SidebarMenuItemProps = {
  id: string;
  isCollapsible: boolean;
  subItems(props: { groupProps: React.ComponentProps<'nav'> }): React.ReactElement<SidebarGroupProps>;
  callToClose?: any;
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
